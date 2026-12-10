const n=`Lattice 是一个统一消息传输平台：多协议接入、任意格式消息、离线补投、高可用部署。它由三部分组成——单二进制的 Rust 节点、一套 React 管理控制台，以及面向开发与生产形态的部署资产。

它不承载业务语义。消息是什么格式、属于哪个业务，平台不关心；平台关心的是信封结构、投递状态、顺序与可达性。插件中心、录音分发、大文件传输都是这套机制的用法，而不是它的目的。

## 设计原则

三条约束贯穿整个设计：

- **默认零知识。** 服务不解析、不解密消息体，只处理统一信封——\`id\`、会话、发送方、类型、内容类型、编码、压缩、分片表、路由目标、时间戳、校验和。需要看内容必须显式启用 \`inspectable\` 模式；这条边界一旦松动，平台就会逐渐长出业务逻辑。
- **中间件是组件，不是实现细节。** PostgreSQL 是权威存储，Redis 提供热态与默认总线，NATS JetStream 可作主总线，MinIO 存大对象、媒体分片与插件包。全部部署在进程之外：故障时能定位到具体组件，扩容时能单独扩。
- **能力按需编译。** QUIC、WebTransport、WASM 插件宿主、OTLP 追踪都是 feature flag，默认不编译进节点。

## 架构

\`\`\`text
客户端：桌面 / Web / 设备 / 服务
   │  REST · WebSocket · gRPC · MQTT · QUIC · WebTransport
   ▼
lattice-node（单二进制，无状态，可水平扩展）
   ├─ ingress   协议适配 · RS256 验签 · 设备指纹 · 限流
   ├─ pipeline  校验 → 幂等去重 → 分片 → 压缩 / 加密
   ├─ routing   在线多端投递 · 离线队列与补投 · 话题广播
   ├─ media     信令 · WS 隧道兜底 · TURN 票据 · 录制旁路
   └─ admin     /v1/admin/* · Prometheus 指标 · 审计日志
        │                 │                  │
        ▼                 ▼                  ▼
   PostgreSQL        Redis / NATS         MinIO
   权威存储           热态 + 总线         对象 / 分片 / 媒体
        │
        ▼
lattice-transfer（无状态）
   HMAC 票据 → Range · 断点续传 · 多端点故障转移
\`\`\`

节点本身无状态，连接落在哪个节点由 Redis 的在线索引记录，跨节点投递走总线（默认 Redis Pub/Sub，可切 NATS JetStream）。

一条 WebSocket 消息的路径：\`hello\` 携带 access token 与设备指纹，服务端验签、查设备、登记在线索引；消息到达后先做幂等判定，超过阈值则切片，小消息直接进管道；路由层检查接收方是否在线，在线推到对应连接，离线写入待投队列，重试到上限进死信；持久化完成后回 \`receipt\`。

接入层把六种协议收敛到同一套信封。WebSocket 与 REST 共用端口，靠升级请求区分；MQTT 支持 TLS / mTLS、QoS 2、通配符订阅与共享订阅，入站消息同样进入管道持久化，并支持按 topic 的离线补投；QUIC 与 WebTransport 默认不编译，需要用 \`--features quic,webtransport\` 构建；gRPC 是节点间接口（\`Route\` / \`FetchChunks\` / \`Heartbeat\` / \`WatermarkSync\`），用于跨节点投递与 Redis 故障后的序号水位对账。媒体面单独处理信令与隧道：信令走信封，媒体优先 WebRTC，失败回退到 WS 二进制隧道，TURN 凭证由节点临时签发；录制旁路只在隧道回退路径上开启，写入有界队列，队列满则丢弃并计数。

## 传输路径矩阵

同一条消息走哪条路径由大小和类型决定，边界在文档中是一张唯一权威的表，避免两端各自取值：

| 条件 | 路径 | 说明 |
| --- | --- | --- |
| ≤ 1 MB | 单信封，payload 内联 | 落 \`messages\` 表，WS \`envelope\` 帧传输 |
| 1 MB – 32 MB（可配） | WS 分片信封 | 256 KB 每片，片级 xxhash64，整体 sha256，缺片用 \`request-chunks\` 定向重传 |
| > 32 MB 或文件 / 图像 / 媒体 | MinIO Multipart | 8 MB 每片，\`chunks_index\` 记录进度，支持断点续传 |
| 流（音视频） | 媒体面 | 不走分片管道；信令走信封，媒体走 WebRTC / QUIC / WS 隧道 |

分片信封不落 \`messages\`、不分配会话序号，幂等键是 \`<id>.c<i>\`；只有重组校验通过时才产生逻辑消息并获得 \`seq\`。这条归属规则写在设计文档里，因为一旦分片被当成独立消息入库，消息列表会重复、序号会膨胀。

## 可靠性

**幂等判定分两层，顺序另有一层保障。** 去重热层是 Redis 的 \`dedup:{id}\` SETNX 加 TTL，冷层是 PG 表 \`message_dedup(id)\` 的唯一约束——插入冲突即判重，直接回 \`ack(state=delivered)\`。保留期取 \`max(消息 TTL, 重传窗口)\`，默认 24 小时；永不过期消息的去重记录随消息一起保留。顺序由会话序号承担：Redis 递增、PG 侧留水位，用于排序与故障后对账，不参与去重判定。

压测期间出现过一次反向验证：清空 Redis 后重跑同一批消息 id，热层失效，PG 冷层仍然拦住了它们，回了 \`delivered\` 却不路由。排查结果是压测脚本的消息 id 不唯一——脚本缺陷，但正好验证了冷层的必要性。

**离线投递分三个粒度。** \`pending:{user}\` 用户级、\`pending:{user}:{device}\` 设备定向、\`pending:{user}:topic:{t}\` 广播离线，都是以序号为 score 的 ZSET。多端语义是默认全端投递、设备级独立 ACK、任一设备 acked 即视为回执完成、已读水位按 \`(conversation, device)\` 单独记录。这三套待投队列是 Redis 中唯一无法自证的数据，所以有一个周期 5 分钟的重建对账任务，专门处理主从切换后条目静默消失的情况。

**降级路径逐条写明。** PG 暂时不可写时，节点把满足条件的小消息写进本地 WAL——只收 payload 内联、无对象引用、≤1 MB、非分片的消息，文件超过 64 MiB 明确拒绝并计数，恢复后按 2 秒周期回放，回放只补持久化，依靠去重保证幂等，不重复路由、不重发回执。Redis 抖动时用本地路由缓存兜底并标记 stale，同时禁止跨节点投递。NATS 不可用时广播退回 Redis Pub/Sub。哪些在承诺内、哪些不在，文档分开写：PG 与 Redis 同时失效不在承诺内。

## 下载传递平面

比发消息更麻烦的是下载：几十兆的安装包、源码归档或一段录制，要稳定送到一台网络一般的机器上，还要能断点续传、能重试，同时不把对象存储的地址与签名暴露给客户端。

控制面与数据面因此拆成两个进程。节点只做一件事：为 \`/v1/hub/.../download\`、源码归档、大消息、分片、录制段签一张短期 HMAC 票据，返回 \`302 /t/{token}\`；字节由 \`lattice-transfer\` 流式输出，支持 \`Range\`、断点续传与多端点故障转移，可独立水平扩展。节点本身不代理对象字节，客户端也不需要知道 MinIO 在哪、桶叫什么。关掉 transfer 后回退为对象存储预签名重定向，行为等价但少一层隔离。

边界同样明确：transfer 不做 JWT 鉴权（只认能力票据）、不解析或转码内容（零知识边界不变）、不做 CDN 缓存失效（内容按 sha256 标记 immutable）。

## 插件目录

83 条 REST / WS / SSE 路径里，有 13 条属于插件中心：

\`\`\`text
GET    /v1/hub/plugins — 目录（搜索、分类、分页）
POST   /v1/hub/plugins — 发布，创建草稿版本
GET    /v1/hub/plugins/{id} — 详情（版本列表与 README）
DELETE /v1/hub/plugins/{id} — 下架
PUT    /v1/hub/plugins/{id}/versions/{v}/blob — 上传安装包字节
GET    /v1/hub/plugins/{id}/versions/{v}/source — 源码归档（PUT 上传）
GET    /v1/hub/plugins/{id}/versions/{v}/download — 带票据的下载跳转
GET    /v1/hub/installs — 拉取安装记录
PUT    /v1/hub/installs/{id} — 上报单条记录（DELETE 移除）
GET    /v1/hub/mine — 我发布的
GET    /v1/hub/stats — 下载计数
GET    /v1/admin/hub/reviews — 待审列表
POST   /v1/admin/hub/plugins/{id}/versions/{v}/approve — 批准
POST   /v1/admin/hub/plugins/{id}/versions/{v}/reject — 驳回
\`\`\`

规则是：用户发布的版本先进待审队列，批准后才对他人可见；已批准版本不可变，修改必须发新版本；未上传包体的草稿 30 分钟后清理。元数据走 REST，字节走 transfer。这套接口不知道插件是什么，只知道版本、字节与可见性——正因如此，同一套机制可以同时承载消息、分片、录制片段与同步记录。

## 安全与可观测

访问令牌是 RS256 签名的 JWT，刷新令牌轮换且只存哈希；签名密钥支持双 key 重叠窗口，轮换期间新旧令牌都能验过。每个安装登记设备指纹，角色分 \`admin\` / \`ops\` / \`user\`，最低权限的 \`user\` 只能访问自己的资料、设备、会话、消息、话题与插件提交。交付形态上，密钥只从环境变量或密钥管理器注入，不写 TOML、ConfigMap、镜像或日志。

可观测由 Prometheus 指标、Grafana 看板与分级告警组成：P1 覆盖服务不可用、消息积压超阈值、去重全层失效；P2 覆盖延迟超标、重传率升高、WAL 增长；P3 覆盖磁盘与内存水位。OTLP 追踪是可选编译项。核心指标包括连接数、消息计数、端到端延迟与背压丢弃计数——最后一项在媒体压测中做到了逐帧对账。

## 与 RytenBench 的分工

这条线的另一端是 [RytenBench](/diary/1)：客户端知道插件是什么，Lattice 不知道。

\`\`\`text
RytenBench（制作端）
  插件源码 + 打包 zip
        │  POST /v1/hub/plugins（包 + 源码 + 版本 + changelog）
        ▼
Lattice（送达端）
  草稿版本 pending ──► 管理员审核 ──► published（版本不可变）
        │
        ▼
  目录 / 版本历史 / 安装记录 / 插件数据快照
        │  GET .../download → 302 /t/{token}
        ▼
另一台机器：userData/plugins/<id>/
        └──► 解出源码进对话 ──► 模型修改 ──► 再发新版本
\`\`\`

边界是明确的：知道插件语义的一侧不负责送达，负责送达的一侧不理解插件。代价是多一层协议，收益是两侧可以各自演进——客户端的插件模型变化不需要平台跟着改，平台的传输机制升级也不需要客户端参与。

## 实测与未验证项

压测脚本与原始数据都在仓库的 \`perf/reports/\` 下，失败档位保留。

| 场景 | 实测 | 判定 |
| --- | --- | --- |
| 连接风暴（单节点） | 5000 WS 连接，建连 P99 144 ms，稳定 30 秒无异常断开，RSS 249.5 MB | PASS |
| 消息吞吐 500 msg/s | receipt P99 145 ms | PASS |
| 消息吞吐 1000 msg/s | 全部收齐，receipt P99 4.57 s | 饱和拐点 |
| 消息吞吐 2000 msg/s | 服务端 ingest 上限约 1203 msg/s，收齐率 60% | FAIL |
| 离线补投 | 1000 用户 × 10 条，10000 条补投耗时 5.65 s（约 1770 msg/s），0 重复、0 缺口 | PASS |
| 媒体隧道 | 100 路 × 64 KiB 帧，中继 P99 243–300 ms | PASS |
| 三节点（每节点 400 msg/s） | 聚合 1199.5 msg/s，线性度 1.0004，到达率 100% | PASS |

设计目标是单节点 5 万连接、1 万 msg/s、同机房 P2P 延迟 P99 低于 50 ms。当前实测分别是目标的 10%、12%，延迟指标尚未有真实观测——\`lattice_e2e_latency_seconds\` 仍是占位值。另外几项没有验收条件：跨主机集群的线性度、NATS 总线下的多节点结果、5 万台设备离线补投、5000 路媒体流。所有数字都来自一台共享笔记本，PG 与 Redis 为单容器单实例，多节点档位的失败大多源于共享依赖先饱和，而不是节点本身——这一点在报告里单独标注，没有当作生产容量。

## 部署与运行

\`\`\`bash
cargo vendor cargo-vendor2
docker compose -f deploy/compose/dev.yaml up -d --build
\`\`\`

开发栈起来后：控制台 \`127.0.0.1:8088\`（nginx 反代 \`/v1\` 与 \`/t\`），节点 8080，transfer 8090，MinIO 控制台 9001，Prometheus 指标 9100 / 9101，MQTT 1883，NATS 4222。控制台 19 个页面，中英双语，覆盖节点、队列、死信、话题、会话、设备、审计、密钥、插件审核与数据同步。开发栈首次启动会创建管理员账号，口令在 \`deploy/config/dev.toml\` 中，仅限本地，对外开放前必须更换。

部署资产分四类：\`compose/dev.yaml\` 单机开发栈，\`compose/prod.yaml\` 单机生产形态（生成密钥、中间件带口令、只暴露控制台端口），\`compose/ha-dev.yaml\` 多节点演练栈，\`deploy/helm/lattice\` 带自动扩缩、中断预算、网络策略与备份的 Helm chart。\`deploy/production/\` 里的 Patroni、etcd、Sentinel、纠删码拓扑是组件级起点，不是开箱即用的集群，文档逐条说明哪些性质仍需要在目标环境验证。

仓库规模：90 个 Rust 文件、约 7.3 万行，三个 crate（\`lattice-core\` / \`lattice-node\` / \`lattice-plugins\`），12 个数据库迁移，83 条 OpenAPI 路径。设计文档集共 8 份（仓库根 2 份，\`client/docs\` 与 \`platform/docs\` 各 3 份），跨文档的约定以「定义处 + 引用处」的形式维护，同一参数不允许出现第二种取值。

仓库地址：[github.com/Aitenry/lattice](https://github.com/Aitenry/lattice)，Apache-2.0 许可。
`;export{n as default};
