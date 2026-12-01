RytenBench 是一个本地优先的桌面工作台：文档与知识库、AI 助手、插件中心三块能力在同一个窗口里，数据存在本机。底座是 Electron 44、React 19 与 TypeScript 5.9，渲染层用 React Router 的 hash 路由，数据库是 PGlite（PostgreSQL 的 WASM 构建）配 Drizzle ORM，编辑器基于 TipTap 3。除插件目录与账号同步，其余功能不依赖网络。

它针对的是三处具体的割裂：文档、待办、知识图谱分属三个工具，彼此不认识；AI 会话与真实工作目录脱钩，只能贴代码、改不了文件；插件生态要么绑定某个云账号，要么只分发打包产物，模型拿不到源码。

## 核与插件的边界

Notes、AI 助手、插件中心三个核心面编译进主程序，使用普通的 `harness:*` / `notes:*` / `lattice:*` IPC 命名空间，不进入插件注册表，也没有安装、启用、卸载这些状态。其余能力都是插件：官方提供任务规划与音乐播放器两个，第三方扩展同样从磁盘包加载。

切分判据是能否在不影响其他部分的前提下卸载。核心面之间存在直接的数据引用：助手通过贡献点取得文档、待办与图谱工具，两者共用同一个数据库实例，shell 也依赖它们注册的通道；插件只通过宿主契约与贡献点交互，因此可以整体撤除。

## 文档与知识库

编辑器是 TipTap 3 的所见即所得实现，Markdown 双向转换；MDX 的 `import` / `export` / JSX 在编辑与预览中都原样保留，不被转义。支持斜杠块菜单、表格、任务列表、KaTeX 公式与 Mermaid 图表。粘贴或拖入的图片按类型压缩：截图保持 PNG，其他格式转 JPEG（q0.85），GIF 直通。导入覆盖 `txt` / `md` / `docx` / `html`（DOCX 走 mammoth，网页正文走 Readability，两者统一转 Markdown），导出为 Markdown。

知识库是带嵌套目录的 wiki，文档与目录是多对多关系，同一篇文档可以同时挂在多个知识库里。待办有优先级、状态、分类、Markdown 正文和任务间依赖图。

知识图谱由配置的模型从知识库文档中抽取，流程是：按标题分块 → 实体与关系抽取（LLM 调用带缓存）→ 跨块同名实体合并 → 可选的 gleaning 二次补漏 → 新文档增量追加。结果用 ECharts 渲染，节点位置持久化，构建进度以流式事件推进度浮层。并发数、分块大小、gleaning 阈值，以及图谱与嵌入所使用的模型，均在设置中调整。

## 助手运行时

工作区绑定磁盘上的真实目录，会话、子代理与记忆按工作区隔离，切换工作区不会串历史。

会话层提供的能力包括：流式输出与思考内容展示、工具调用卡片、逐轮用量统计（缓存读/写、推理占比、调用次数）；持久目标（带轮次上限，自动续跑以独立轮次呈现）；计划模式（先探索再通过 `exit_plan_mode` 提交方案，人工批准后才执行）；子代理与后台代理（可并行、有独立系统提示与记忆目录，也可由主代理用 `agent_create` 自行创建）；Agent Teams 的共享任务板（带 `blockedBy` 依赖、写入范围提示与 `revision` 乐观校验，避免并行 worker 争抢同一任务）。

工具面覆盖文件读写、`grep` / `glob`、`web_fetch` / `web_search`、`read_document`（docx / xlsx / pptx）、`read_image`、`apply_patch` 多文件补丁、`str_replace_editor`、`execute`（支持后台作业）、持久 PTY 终端、`run_code`（在 `node:vm` 中以 `await tools.<name>()` 调用只读工具）、`workflow` 编排、定时任务与 `mnemon_*` 记忆工具。一条回复里的多个只读调用并发执行，写操作或命令构成屏障并保持原顺序；工具可声明协作式超时，超时返回可读结果而不是挂住整轮。

权限分三档：`read-only`、`workspace-write`（默认）、`danger-full-access`。`execute` 的每条命令都进 OS 级沙箱——Windows 用受限令牌加 capability SID，Linux 用自建的 Landlock 启动器（装了 `bwrap` 则优先用它），macOS 用系统 `sandbox-exec`。越界写入由内核拒绝，并以 `[sandbox: …]` 标记回给模型；检测不到可用后端时不执行命令，不做无沙箱降级。

写入全部留痕：磁盘上保留前像快照，diff 视图支持按 hunk 保留或回退。上下文靠两套机制维持——回放历史时零成本裁剪工具结果，以及把最旧的对话折叠成结构化摘要检查点。长期记忆是三层结构（每轮注入的 runtime 记忆、按冷热分级的项目文档、带关系图的长期空间），以 13 个工具暴露给模型。

此外还有 MCP 服务接入（stdio 与 Streamable HTTP / SSE，资源可读）、Skills 目录（默认不启用，选中后只注入名称与描述索引，正文按需加载）和定时任务（一次性、每 N 分钟、每天定时，错过的运行跳过而不回放）。

## 插件体系

插件包结构固定：`plugin.json` 声明 id、名称、版本、入口与图标，`main.cjs` 与 `renderer.mjs` 分别是主进程与渲染进程入口，可带懒加载 chunk 与样式文件。宿主在构建期把指向内核的 import 改写为 `@host/**`，运行期注入自己的单实例——主进程侧是数据库、provider、i18n、`safe-send` 等模块表，渲染侧是 15 个宿主 UI 模块加 react、react-dom、antd 等依赖——因此插件不会打包第二份 React 或 antd，provider 上下文与组件实例保持共享。

可逆性是宿主契约的核心：安装返回 dispose 函数，副作用按后进先出回滚，禁用时路由、菜单、设置页、IPC 与事件通道、i18n 资源、注入给模型的工具全部撤销。IPC 通道按 `plugin:<id>:<channel>` 命名，宿主校验归属并拒绝重复注册，插件加载或卸载后把权威通道列表推给预加载白名单。卸载只删代码，数据删除需要单独确认；重装后数据仍在。

## 插件中心

插件中心是可选的。不登录也能用助手、文档与本地插件安装；登录后才出现目录、发布与跨设备同步。会话设计偏保守：access token 只在主进程内存里，refresh token 经系统 keystore 加密并绑定签发节点，换服务器地址旧会话立即失效；渲染进程从不直接向平台发 HTTP 请求。

安装走 hub 或本地包，两条路径最终进同一个包内核：校验 `sha256`、拒绝路径穿越、校验 `plugin.json`，再落到 `userData/plugins/<id>/`。版本可单独升级或回退，也可一次更新全部已过期插件。带源码的版本会额外解出源码并写 `source.json` 标记；选择在对话里编辑时，该目录被当作插件工作区打开，模型直接修改文件。

同步的对象是安装记录（版本、启用状态）与插件数据快照，不是工作区。同步时机：启动、登录后、每 60 秒、窗口重新获得焦点时拉取；插件变更后 5 秒推送。插件可以自己声明快照内容，没有声明的回落到 `userData/plugin-state/<id>.json`（≤256 KiB）。冲突用 `data_rev` 检测，记下来让用户选，不静默覆盖；平台侧已删除的插件，安装记录标为孤儿，本地文件不动。账号数据按 `userData/profiles/<baseURL + userId>/` 隔离，切换账号时原地换容器，不必重启进程。

## 进程结构

```text
renderer · React 19 · hash routing
  ├─ 系统页：助手 / Library / 插件仓库 / More
  └─ 插件 UI：plugin:// 加载，仅可占用宿主槽位
        │
        │ preload · contextBridge
        │ window.api.system / .lattice / .plugin
        ▼
main · Node
  ├─ AI 运行时：messages / tools / chat-model / graph
  ├─ 工具注册表 → 权限模式（只读·工作区·完全访问）→ OS 沙箱
  ├─ PGlite + Drizzle：单集群，启动期加锁迁移
  ├─ 插件宿主：可逆加载，effect 按 LIFO 回滚
  └─ Lattice 客户端：session / hub / sync
        │
        ├── 工作区目录：文件工具、前像快照、diff
        ├── userData：数据库、插件、密钥、会话
        └── HTTP(S) /v1 ──► Lattice 节点
```

分工是单向的：渲染进程只负责界面，不持有令牌，也不发网络请求；主进程持有会话、数据库、模型密钥和全部文件权限；预加载层是两者之间唯一的门，通道白名单由主进程下发。模型能做的每一件事，都是主进程显式注册的一个工具——这是允许它改文件的前提。

## 三个设计取舍

**1. 自研 AI 运行时，不用第三方 agent 框架。** `src/main/ai/` 只覆盖需要的表面：消息类型、工具工厂、chat model 契约、一个最小状态图。几处刻意的选择：`invoke()` 内部恒走流式，把增量喂给图；`bindTools()` 返回轻量包装，并发代理不会互相污染工具集；不内置重试，重试预算集中在 `model-recovery.ts`，谁能重试、重几次、从哪一步续跑都是可读代码。其中一处值得说明的是空响应处理：部分网关会用 2xx 返回空流或错误页，上游框架通常视为成功，得到一个空回合；这里的做法是先用非流式再请求一次，仍为空则抛 `ModelEmptyResponseError`，附带 `finish_reason` 与两份原始响应。OpenAI 兼容层同样偏宽容：base URL 两种写法都试，SSE、仅 CR 的分帧、裸 NDJSON、JSON 数组都能解析；网关因不认识 `stream_options`、`thinking` 之类可选字段返回 400/422 时，退成最小请求体再试一次。

**2. 把权限下沉到操作系统。** 应用层校验容易被绕过，因此每次命令执行都经过内核级边界，越界写入以内核拒绝的形式返回给模型。代价是沙箱后端不可用时只能拒绝执行，没有无沙箱回退。

**3. 插件宿主坚持单实例注入。** 若允许插件各自打包 React 或 antd，provider 上下文会分裂，样式与 hooks 也会出现两套语义。代价是插件必须遵守 `@host/**` 的导入约定与槽位契约，收益是禁用、替换、升级都不会留下半生效的状态。

## 与 Lattice 的分工

插件中心只是这个仓库的一半，另一半在 [Lattice](/diary/5)：目录、版本、审核、安装记录与数据快照都存在平台侧。

```text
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
```

这条线是闭合的：在一台机器上写插件、打包、发布；审核通过后另一台机器登录即可安装；装下来的版本自带源码，可以直接进对话修改。中间不需要手工拷文件或记住上次放在哪个目录。

## 现状

| 项 | 现状 |
| --- | --- |
| 代码规模 | `src/` 下 666 个 TypeScript 文件、约 16.8 万行；47 个离线回归测试文件（`node:assert`，逐个进程执行） |
| 运行时 | Electron 44，主 / 预加载 / 渲染三进程 |
| 存储 | PGlite + Drizzle，单集群，迁移启动期加锁应用 |
| 模型接入 | 13 个协议条目：OpenAI 兼容、Anthropic、Gemini、Vertex、Bedrock Converse、Cloudflare Workers AI、Mistral、Ollama、OpenRouter、xAI 及两种自定义端点 |
| 插件 | 官方两个（`task-planner`、`music-player`）；全新安装的插件表为空 |
| 平台 | Windows / macOS / Linux 安装包，无 Web 与移动端 |

已知限制：

- **同步范围只有插件。** 工作区文件、会话、笔记与数据库都不上云。这是隐私上的取舍，代价是换机器不是无缝迁移。
- **两个工具只在完全访问模式下可用。** `terminal_open` 与 `run_code` 需要真实 PTY 和 `node:vm`，两者都不是安全边界，因此被限制在 `danger-full-access`。
- **核心里没有内置插件。** 新装的客户端插件列表是空的。
- **只有桌面端。** 没有浏览器版本，也没有移动端。

## 运行

```bash
git clone https://github.com/Aitenry/ryten-bench.git
cd ryten-bench
pnpm install
pnpm dev
```

Node ≥ 20.19（推荐 22 LTS），pnpm ≥ 9。不登录即可使用助手、文档和本地插件安装；插件中心需要指向一个 Lattice 节点的账号。

仓库地址：[github.com/Aitenry/ryten-bench](https://github.com/Aitenry/ryten-bench)，Apache-2.0 许可。
