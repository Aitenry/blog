## 一个不绑定业务语义的消息平台

Lattice 是 RytenBench 插件中心背后的平台，也是我最近主要在写的东西。

它想解决的问题很朴素：让任意格式的消息，通过任意协议，可靠地从一端到另一端；平台本身不理解业务，只负责把消息送到。业务语义交给客户端和插件，服务端统一处理"消息信封"。

它由三部分组成：一个 Rust 单二进制平台节点、一个 React 管理控制台，以及一套能直接上生产的部署资产。仓库当前版本 0.5.0，设计文档走到 v0.18——八份文档，所有跨文档的取值约定集中在设计方案的 §17。

## 组成与目录

| 部分 | 技术 | 说明 |
| --- | --- | --- |
| 平台节点 | Rust / axum 0.7 / tokio / sqlx / redis | `crates/lattice-node`：接入 + 管道 + 路由 + 存储 + 媒体 + 管理 API |
| 核心库 | Rust | `crates/lattice-core`：Envelope、frame、ID、key |
| 插件库 | Rust + wasmtime | `crates/lattice-plugins`：格式适配插件与 WASM 宿主 |
| 控制台 | React 18 + TypeScript + Ant Design 5 + Vite 5 | `web/`：中英文双语 |
| 部署 | Docker Compose / Helm / 生产组件 | `deploy/`：dev、ha、Patroni + etcd、NATS、MinIO、TLS、备份 |
| 契约 | OpenAPI 3.1 / proto | `openapi/`、`proto/` |
| CI | rust / web / helm / observability | `.github/workflows/` |

平台节点是单二进制的：起一个进程，里面同时是 REST / WS / gRPC / MQTT 的接入层、消息管道、在线路由、离线补投、媒体面和管理 API。中间件——PostgreSQL、Redis、NATS、MinIO——都在进程外。

## 多协议接入

| 协议 | 实现 | 状态 |
| --- | --- | --- |
| REST + SSE | axum 0.7，93 个 HTTP 操作 | 默认编译 |
| WebSocket | 同端口升级，13 个命令帧 | 默认编译 |
| gRPC | tonic 0.12，`NodeInternal` 四方法 | 默认编译 |
| MQTT | 手写 3.1.1 / 5 子集，TLS / mTLS | 默认编译 |
| QUIC | quinn + TLS 1.3 + 私有 TLV | `quic` feature，默认关闭 |
| WebTransport | 浏览器 HTTP/3 入口，桥接到本地 QUIC | `webtransport` feature，依赖 `quic` |

REST、WS、gRPC、MQTT 是默认编译的；QUIC 和 WebTransport 是可选 feature，不启用时对应的依赖根本不参与编译。这个取舍我很喜欢：不假装所有协议都同等成熟，边界写在 Cargo feature 里。

gRPC 的四个方法分别是 `Route`、`FetchChunks`、`Heartbeat`、`WatermarkSync`，配置里可以给 `[grpc]` 填 mTLS 证书、私钥和客户端 CA；全空时就是明文开发模式，并在启动时打 WARN。

## 消息管道

所有消息统一封装成 Envelope——`id`、`conv_id`、`seq`、`sender`、`checksum`、payload 等字段——平台只按定位字段路由。

- **幂等**：逻辑消息用 `id`，分片用 `<id>.c<i>` 各自作为幂等键。热层是 Redis `dedup:` SETNX + TTL，冷层是 PG `message_dedup` 唯一约束；默认去重窗口 24h，`ttl_seconds = 0`（永不过期）的消息，去重行随消息一起保留。
- **分片**：REST 请求体内联上限 1MB，超过 1MB 要求改走 WS 或分片；分片阈值 32MB，大对象落 MinIO，消息只留 `payload_ref`。
- **在线路由**：默认投递到该用户的所有在线设备；指定 `route.to_devices` 时按设备定向，不复制多份存储。
- **离线补投**：分用户级、设备级、topic 级三种 pending 队列，score 是 `seq`，设备上线即按序补投。投递 10s 未 ACK 按 1 / 2 / 4 / 8 / 16s 退避重投，5 次后进死信队列，可人工重放。
- **顺序**：同一会话内 Redis `INCR seq:{conv}` 保证单调递增；每 30s 把水位落 PG `conv_seq_watermark`，Redis 主从切换后按 `max(Redis, PG) + 1` 续发。跨会话的全局顺序不做承诺。
- **本地 WAL**：PG 不可写时，只把"payload 内联、无 `payload_ref`、≤1MB、非分片"的小消息写进本地 WAL（`max_bytes = 64MiB`，逐行 JSON + fsync，2s 重放一次），恢复后只补持久化，幂等靠 dedup，不重发回执。大消息和大对象明确返回 500 并计 `lattice_wal_dropped_total`，不静默丢。

消息表按月分区，主键是 `(id, created_at)`——这是修过的一个坑：分区表的主键必须包含分区键，所以全局唯一性实际上是靠非分区表 `message_dedup(id)` 兜的。

## 格式适配与 WASM 插件

平台内建了文本、JSON、XML、Protobuf、MsgPack、二进制等格式的转换，另外有一张 `plugins` 表承载服务端格式插件。WASM 宿主是最小版本：

| 项 | 取值 |
| --- | --- |
| 运行时 | wasmtime 49.0.7，Cranelift JIT |
| 内存上限 | 64MiB |
| 执行配额 | fuel + 500ms 墙钟 |
| 并发 | 8 |
| 熔断 | 失败后 30s 内不再调度 |
| 沙箱 | 无 WASI，无文件系统、网络 |

插件包在磁盘上是 `<ns>/manifest.json` + `plugin.wasm` + `signature`。签名覆盖 `sha256(wasm || 规范化 manifest JSON)`，算法 Ed25519（ring 实现），`signing_key_id` 对应配置里的 `trusted_keys`。

默认是 fail-closed 的：`require_verified_signature = true`，未签名、验签失败、未知 key 都不加载。即使把开关关掉，坏签名仍然按篡改拒绝。插件支持热重载；新包被拒时会回退到上一个可用版本，坏包只告警 + 记指标，不拖垮宿主。

## 总线与广播

跨节点投递的主路径是 NATS JetStream：每节点一个 durable consumer（`route` / `broadcast`），显式 ack，`max_deliver = 5`，四个 Stream 幂等创建。NATS 不可达时自动回落 Redis Pub/Sub，`/v1/ready` 的 `degrade.bus` 会如实报告当前运行时后端，不撒谎。

广播 / Topic 的订阅关系存 PG，热缓存在 Redis；每个用户每个 topic 维护一个 offset，离线期间的消息按 offset 补投。

## 媒体面

- `stream-sig` 走 Envelope，服务端只校验定位字段，并强制 `sender` 为认证身份，其余字段透传。
- `stream-data` 是 WS 隧道帧：`[ver][flags][stream_id_len][stream_id][payload]`，≤64KB；只允许 offer 建立的会话双方互发。
- 会话映射在 Redis `lattice:stream:{id}`，TTL 120s，offer 时建立、bye 时删除。
- 目标离线或队列满时直接丢弃，不进 pending——协商超时 10s，由客户端降级到下一条路径。
- TURN 有 coturn 部署骨架和真实凭证分配；录制是 v0.18 的最小版本：只在 WS 回退路径上把 `stream-data` 分段 tee 到 MinIO，默认关闭，不封装 MP4 / OGG。

节点下线也是显式的：发 `byef`、`/v1/ready` 返回 503、拒绝新 WS，Helm 里配 `preStop`，让滚动升级不硬切连接。

## 安全

| 项 | 做法 |
| --- | --- |
| 认证 | RS256 JWT，access token TTL 900s，双密钥重叠轮换 |
| 设备 | 登录注册 per-install 指纹；WS `hello` 必须与库内一致 |
| 密码 | argon2 |
| 权限 | RBAC 三角色 `admin` / `ops` / `user`，控制台按角色裁剪菜单 |
| 幂等 | `Idempotency-Key`（ULID），24h 内同 key 同 body 返回首次结果，同 key 不同 body 返回 409 |
| 策略 | 零知识策略模式；要检查内容必须显式打开 inspectable，平台默认不可见明文 |
| 审计 | `audit.log` 消费到 PG，幂等落库、重试、DLQ |
| 错误 | 统一 `{code, message, envelope_id?, details?, trace_id}` |

限流也算在契约里：消息 100 msg/s、25MB/s，topic 订阅 100/用户，存储 10GiB，登录 10/min/IP + 5/min/账号，MQTT 每设备 10 msg/s，离线补投 200 msg/s。

## 可观测性

- Prometheus 指标 + 无认证只读的 `GET /metrics`——Prometheus 并不持有管理 JWT，原来只有带 RBAC 的 `/v1/admin/metrics`，监控系统等于要拿一份能读全平台的凭据。
- Grafana 19 个面板、18 条告警规则，按 P1 / P2 / P3 分级。
- OTLP/gRPC tracing 放在 `otel` feature 后面，默认不编译；关闭时行为与接入前完全一致。
- 控制台实时数据走 SSE：online（1s）/ node（2s）/ deps（5s）三份快照由一个后台任务算好，连接只读内存，不再每条连接各自 SCAN Redis。前端 `useSse` 带 1s→30s 退避重连。

## 管理控制台

React 18 + TypeScript + Ant Design 5 + Vite 5，中英文双语，登录态走管理面 JWT。

页面一共 17 个：总览、用户、设备、会话、消息、Topic、队列、死信、节点、插件、插件中心、格式、密钥、录制、配置、审计、登录。

总览页不再轮询——原来的实现是 15s 定时器同时打三个接口，数字最多滞后 15 秒；现在完全由 SSE 推送。

## 部署

| 形态 | 内容 |
| --- | --- |
| 开发 | `deploy/compose/dev.yaml`：pg / redis / minio / nats / node / web，可选 turn |
| 高可用演练 | `deploy/compose/ha-dev.yaml`：多节点 + 负载均衡 |
| 生产 | Helm chart：HPA / PDB / NetworkPolicy / Ingress / backup / PITR / canary |
| 组件级 | Patroni + etcd、NATS、Redis Sentinel/HA、MinIO、TLS、备份与恢复 |

开发栈的入口：控制台 `127.0.0.1:8088`（nginx 代理 `/v1`），节点 REST / WS `127.0.0.1:8080`，MinIO 控制台 `9001`，Prometheus 指标 `9100/metrics`。健康检查是 `GET /v1/health` 和 `GET /v1/ready`。

数据层的分区粒度按保留期来：`messages` 按月，`audit_log` 按周，`metric_snapshot` 按日（在线数据只留 30 天，按日分区才能 DROP 老分区）。建桶由节点自己在启动时做——对三个桶幂等 `HEAD` / `PUT`，3 次重试，失败只告警不阻断启动，因为消息面不依赖 S3。

## 接口契约

- `openapi/lattice.openapi.yaml`：OpenAPI 3.1，93 个 HTTP 操作，WS 的 13 个命令用 `x-ws` 扩展登记，MQTT 网关和内部 gRPC 用 `x-mqtt-gateway` / `x-grpc-services` 登记为协议边界，不伪装成 REST。
- `proto/lattice.proto`：节点内部 gRPC。
- 分页两套：游标 `before_seq` / `limit`，偏移 `page` / `page_size`，响应统一包成 `{items, next_cursor?, total?}`。
- REST 路径版本是 `/v1`，破坏性变更要求 `/v2` 与 `/v1` 并行至少一个发布周期。
- CI 里用 `scripts/openapi-diff.py` 对契约：路由改了但 OpenAPI 没改，会报 missing / extra。

## RytenBench 插件中心

这是 Lattice 目前最"产品化"的一块，也是它和 RytenBench 的连接点。

- 用户面 `/v1/hub/*` 共 13 个操作：目录、插件详情、版本列表、包下载、源码、安装记录、统计。
- 独立三张表，加第四个桶 `lattice-plugins`。
- 上传是两步：先传元数据，再传原始字节；下载走预签名 302，access token 不转发给对象存储，客户端按 sha256 校验。
- 每个版本可以带一份 ≤50MiB 的源码 zip，桶内路径 `{id}/{ver}/source/`；安装后客户端把它解压到本地插件存放路径，改完可以重新发布。
- 插件数据用 `data_rev` 做显式冲突：两边都改返回 409，不静默覆盖。
- 平台不执行插件代码。信任模型是"客户端安装校验 + owner 归属可审计"。
- 会话按设备绑定：refresh token 绑定签发节点，换服务器旧会话立即失效。

## 工程状态

0.5.0 是能跑起来的版本。压测与故障演练的口径都写在设计文档里：

- 真实双节点 NATS JetStream 95/95；
- 200 msg/s 灌 2000 条，0 失败，P99 ≈ 70ms；
- 离线补投 40/40，无重复、无缺口；
- 断 PG / 恢复 / 崩溃重启 50/50；
- WS 灌满发送队列的背压实测，确认丢弃有计数（这个指标原来只在两条支路上自增，主下行路径漏了）；
- 阶段验收里还留着单节点 5k WS 的冒烟项，要求无内存增长。

本地的 `scripts/check-all.ps1` 一键跑自检，`scripts/check-docs.py` 做文档一致性门禁——取值只能在一个地方定义，其他地方只能引用。代码在 [github.com/Aitenry/lattice](https://github.com/Aitenry/lattice)。

边界也写清楚：PG + Redis 双宕不在承诺内；poison 消息永久失败后丢弃；QUIC / WebTransport 默认不编译；WASM 宿主是"最小版"；录制只落原始分段，不做封装与回放。

Lattice 和 RytenBench 现在是一条线的两端：一个负责把东西可靠地送到，一个负责把东西做出来。下一步是把 hub 的发布链路放到真实网络里多跑几轮——文档里的边界，只有跑起来才知道哪一条会先撞上。
