## 从 0.1 到 0.2.1

RytenBench 是我给自己写的 AI 工作台：一个 Electron 桌面应用，把文档、知识库、待办、知识图谱、Agent 会话和插件中心放进同一个窗口。0.1 的时候它更像一个功能样板间——每个模块都能点开，但彼此之间没有真正的骨架。0.2.1 是一次彻底的重排。

这一版最重要的不是新增了哪个页面，而是把边界重新划了一次：Notes、AI 助手、插件中心成为三个核心面，其余能力全部下沉成插件；插件中心接上 Lattice 平台之后，插件第一次可以发布、安装、跨设备同步，也可以把源码拉到本地，在对话里让模型直接改。

版本号 0.2.1，今天发布。

## 版本与定位

| 项目 | 内容 |
| --- | --- |
| 版本 | 0.2.1（2026-11-22） |
| 形态 | Electron 桌面应用，Windows / macOS / Linux |
| 定位 | 文档 + 知识库 + 待办 + 知识图谱 + Agent 工作台 + 插件中心 |
| 核心界面 | Notes（Library）、AI 助手、插件中心 |
| 仓库 | [Aitenry/RytenBench](https://github.com/Aitenry/RytenBench) |

README 里的定位写得很直接：**三个核心面是 core features，不是插件**。Notes 和 AI 助手的代码就在 `src/main/**` 与 `src/renderer/src/**` 里，注册普通的 `harness:*` / `notes:*` 命名空间，通过 `window.api.system` 访问；插件中心注册核心 `lattice:*` 命名空间，走 `window.api.lattice`。除此之外的一切——路由、菜单、设置页、模型 provider、IPC 通道、AI 工具——都由插件提供，可以随时启用、停用、卸载。

## 技术栈

| 层 | 技术 | 说明 |
| --- | --- | --- |
| 框架 | Electron 44 / electron-vite 6 | 跨平台桌面外壳 |
| 构建 | Vite 8 / TypeScript 5.9 | 主进程、preload、渲染进程三份构建 |
| UI | React 19 / Ant Design 6 / Tailwind CSS 4 | 组件库 + 原子样式 |
| 路由 | React Router 7（Hash 路由） | 桌面端无需服务端回退 |
| 文档编辑器 | TipTap 3 + tiptap-markdown | 所见即所得与 Markdown 双向转换 |
| 代码编辑器 | CodeMirror 6 | 工作区文件与 diff 审阅 |
| Agent 运行时 | LangChain 1.5 + LangGraph 1.4 | 流式对话、工具、子代理、工作流 |
| 数据库 | PGlite 0.5 + Drizzle ORM 0.45 | PostgreSQL in WebAssembly，本地单机 |
| 图谱与渲染 | ECharts 6 / Mermaid 11 / KaTeX | 知识图谱、图表与公式 |
| 国际化 | i18next 26 + react-i18next | 中英文运行时切换 |
| 打包 | electron-builder 26 | NSIS / DMG / AppImage & DEB |

版本取自 0.2.1 的 `package.json` 与 README 徽章，不是凭印象写的。

## Notes：文档空间

### Dashboard 与文档树

打开 Notes 先看到的是一个 Dashboard：按时间问候、最近文档、未完成待办、逾期计数，以及进入文档树的快捷入口。文档与目录是层级树结构，树内搜索同时覆盖文档、待办和知识库，支持创建、导入、删除与归档。

文档、知识库（连带图谱）、待办和模型 provider 属于全局数据，所有工作区共享；切换或删除工作区不会影响它们。

### 所见即所得编辑器

编辑器基于 TipTap v3，配合 tiptap-markdown 做双向转换：

- `/` 唤出块菜单，表格、任务列表、代码块（带语法高亮）、KaTeX 公式和 Mermaid 图都能直接插入，Mermaid 支持缩放与平移；
- MDX 的 `import` / `export` / JSX 在编辑和预览里都原样保留，不会被 Markdown 序列化吃掉；
- 粘贴或拖入图片会即时压缩：截图保持 PNG，其他格式转 JPEG q0.85，GIF 直通；
- 防抖自动保存 + `Ctrl+S`、保存状态提示、面包屑，以及随文档滚动高亮的 outline 面板。

每篇文档还带标题、摘要、标签和自定义属性。

### 导入、导出与知识库

- 导入支持 `txt` / `md` / `docx` / `html`：DOCX 走 mammoth，HTML 正文用 Readability 抽取，两者统一转成 Markdown；导出回 Markdown。
- 知识库是带嵌套目录树的 wiki，有摘要、标签和封面图。
- 文档通过多对多模型挂进目录，同一篇文档可以同时属于多个知识库；归档对话框可以把它直接移进指定目录。

### 待办与知识图谱

待办有优先级、状态、分类和 Markdown 正文，任务之间可以建立依赖图，Notes 视图右侧有独立的待办面板。

知识图谱是 Notes 里最重的一块：

1. 按标题感知分块（heading-aware chunking）；
2. 让配置好的模型抽取实体与关系，LLM 调用带缓存；
3. 跨块做实体合并，可选 gleaning 二次扫描补漏；
4. 新文档可以增量追加到已有图谱。

结果渲染在 ECharts 画布上，带实体详情面板和持久化的节点位置，构建进度以浮层实时显示。并发、块大小、gleaning 阈值以及图模型 / 嵌入模型都在 Settings → Graph 里配置。

## AI 助手

### 一次对话里有什么

每个工作区绑定一个真实目录，会话（topic）、消息、子代理配置和记忆都按工作区隔离。对话本身是流式的：

- token 按打字机节奏渲染，reasoning（思考）单独展示，工具调用以卡片呈现并可展开看详情；
- 每轮结束有 usage 面板：provider / model、缓存与未缓存输入、缓存读取与写入、输出、reasoning 占比、调用次数；
- 输入区支持文件引用 chip、拖拽或粘贴图片（会先校验所选模型有没有视觉能力），以及消息队列——运行中再发消息会停在 dock 里，可以编辑、删除或立即注入当前轮。

### 目标、子代理与工作流

长任务可以挂一个持久化的目标：goal bar 显示 active / paused / blocked / complete 与轮次进度，自动续跑会作为独立轮次出现在对话记录里。

子代理是命名的，有自己的 system prompt、工具选择和记忆目录，主代理通过 task 工具委派。后台代理并行执行，状态按钮汇总 running / completed / failed / stopped 的运行情况。

workflow 工具更激进一点：模型写一段 JavaScript 编排脚本，顶层 `await`，用 `agent` / `pipeline` / `parallel` / `phase` / `log` / `args` 这些钩子把工作分发给大量一次性子代理。脚本跑在 `node:vm` 沙箱里，没有文件系统、网络和定时器，并发数与总代理数都有上限。

### 三层记忆与上下文压缩

上下文压缩有两套机制配合：回放历史时先跑一次零成本的 tool-result pruner，再由 LLM 摘要把最旧的对话折成结构化 checkpoint，按 topic 持久化，直到压缩边界推进才重新生成。

记忆用的是移植进来的 Mnemon 三层模型：

| 层 | 内容 | 何时可见 |
| --- | --- | --- |
| Runtime Memory | 用户画像 + 项目工作记忆，投影为 `USER.md` / `MEMORY.md` | 每轮注入 prompt |
| Project Documents | Markdown 项目档案，分 active / archived | 检索命中时 |
| Memory Spaces | 图关系 + 深召回，每个空间一个 PGlite 数据库 | 召回时 |

模型侧有 13 个 `mnemon_*` 工具，配置在 More → Memory。

### 文件、变更审阅与沙箱

工作区文件有文件浏览器和 CodeMirror 6 编辑器：Markdown 可在富文本与源码间切换，支持语言模式、搜索、折叠、自动换行和光标/选区状态。磁盘变化实时反映，如果文件在未保存时被外部改动会警告。

Agent 的每次写入都会记录：磁盘上的 before-image 快照加单文件变更历史。diff 视图支持逐 hunk 的 Keep / Revert，也支持 Keep all / Revert all；还能只看历史版本，不会冲掉待审内容。

命令执行全部经过沙箱，三档权限模式：

| 模式 | 含义 |
| --- | --- |
| `read-only` | 只读 |
| `workspace-write` | 默认，只允许写工作区 |
| `danger-full-access` | 全权限 |

`execute` 工具会把命令包进 OS 级沙箱：Windows 用受限令牌 + capability SID，Linux 用自建的 Landlock 启动器（装了 `bwrap` 就用 `bwrap`），macOS 用系统 `sandbox-exec`。越界写入被内核拒绝，以 `[sandbox: …]` 标记回给模型；没有可用后端时命令直接不执行，不做无沙箱兜底。高风险命令先给审批；被拒的调用可以用窄一级的模式重试一次。

### 失败恢复

模型请求失败时会弹恢复对话框：换一个已配置的模型，从中断点继续。prompt 不重发，已完成的工具调用不重跑。

## 插件中心：接上 Lattice

### 账号与会话

登录是可选的，`/login` 是唯一一个全窗口路由。游客状态下 assistant、Library 和本地插件安装都能用；hub 目录、发布和跨设备同步才需要 Lattice 账号。

会话这块做得比较克制：

- 「记住我」只存用户名和服务器地址，不存密码；
- access token 只放在内存里；refresh token 持久化，`safeStorage` 可用时走 OS keystore 加密，不可用时明文落盘并打日志警告；
- refresh token 绑定签发节点，换服务器即丢弃旧会话；
- 启动时恢复并刷新会话：refresh 被拒就登出，网络失败则保留会话，离线启动不会把人踢下线；
- 登录会注册 per-install 的设备指纹和设备名。

登录页的高级选项里可以改服务器地址，默认指向本地开发节点 `http://127.0.0.1:8080`；`RB_LATTICE_URL` 环境变量可以覆盖并锁定这个地址。

### 目录、版本与发布

hub 目录里每个插件显示版本、作者、标签、下载量、安装状态和 source 标记。搜索匹配名称、ID、描述、分类、作者和标签，分类筛选可以再收窄。卡片上直接安装或更新，「Update all」逐个升级，单个失败不会中断其余。

版本历史列出每个版本的大小、源码大小、发布日期和 changelog：可以直接安装旧版本，把某台机器钉在指定版本；也能下载安装包或源码包，下载前校验 checksum。插件的 README 会渲染在详情页。

发布有三条路：

1. 发布插件包文件夹或 `.zip`；
2. 从本地源码目录直接发新版本，只填版本号和 changelog；
3. 导入一个文件夹批量发布里面的插件目录（单插件、插件仓库、`dist/<id>` 布局都认）。

打包 → 元数据 → 字节，三个阶段各有进度。谁能发布由平台决定，客户端没有单独的 admin 模式。

### 源码落盘与跨设备同步

安装带源码的版本时，插件源码会解压到插件工作间的存储路径（回退到 `userData/plugin-sources`），写一个 `source.json` 标记；替换前会备份用户改过的源码。

「Edit in chat」会把这个源码目录作为插件工作区和会话打开，模型可以直接改——改完再 `republish` 成新版本。建不了会话时它就只打开目录并说明原因。

同步的边界很清楚：

- 只同步安装记录（版本、启用状态）和每个插件的状态文件 `userData/plugin-state/<id>.json`（≤256 KiB）；
- 工作区文件、聊天记录、笔记和数据库永不上传；
- 启动和登录后各拉取一次，插件变化 5 秒后推送，另有手动「Sync now」；
- Auto-restore 默认开启，换机或重装后按安装记录把插件补齐，失败按插件粒度逐条报告；
- `data_rev` 两边都变时记 409 冲突，只记录不覆盖，对话框里选本地或云端；hub 里已下架的孤儿记录保留本地文件和数据。

渲染进程不直接发 HTTP：主进程持有会话，只暴露类型化的 `lattice:*` 调用，token 不进渲染进程。

### 插件宿主契约

插件包在磁盘上是这个形状：

```text
<id>/
  plugin.json            id / name / version / description / icon / entry
  main.cjs               主进程入口（install(ctx)）
  renderer.mjs           渲染进程入口（default { manifest, install(ctx) }）
  chunk-*.mjs            懒加载分块
  plugin.css             可选样式
```

打包前源码的布局则是 `manifest.ts` + `main/{index,ipc,db,services}` + `renderer/{plugin,api,Index,components,hooks,utils}` + `shared` + `locales`。`pnpm build:plugins` 把 `scripts/build-plugins.mjs` 里列出的插件打成可加载的磁盘包。

宿主注入共享实例，插件不重复打包数据库、React 或 i18n：主进程侧 `globalThis.__RB_HOST_RESOLVE__` 解析 21 个 host 模块入口，渲染进程侧 `plugin://host/ui.js` 暴露 15 个 host UI 模块和 8 个 vendored 库。

IPC 通道统一命名成 `plugin:<id>:<channel>`，宿主校验归属、拒绝重复，加载或卸载时把权威通道列表推给 preload 白名单。可用的渲染槽位有 `route`、`menu`、`settingsSection`、`appProvider`、`globalComponent`、`api`、`i18n`、`events`、`storage`。

生命周期是可逆的：install 返回 dispose 函数，effect 按 LIFO 回滚，停用即卸载路由、菜单、设置页、provider、IPC 通道、事件通道、i18n 资源和 AI 工具。contribution points 让插件之间可以互相扩展而不互相 import——Notes 就是把文档、wiki、待办、图谱工具通过 `harness.tool` 交给模型的。

应用本身不带任何插件，全新安装的插件注册表是空的；`task-planner` 和 `music-player` 都发布在 Lattice 上，从 hub 或本地包安装。

## 模型与协议

| 协议 | 备注 |
| --- | --- |
| OpenAI | 同时也是任何 OpenAI 兼容 API 的回退 |
| Anthropic | Claude |
| DeepSeek | 含 reasoning 支持 |
| Google Gemini / Vertex AI | Generative Language API / Google Cloud |
| Mistral、Ollama、OpenRouter、xAI | 官方或本地模型 |
| AWS Bedrock / Cloudflare Workers AI | 云平台托管模型 |
| 自定义 OpenAI / Anthropic 兼容端点 | 任意 `/v1/chat/completions` 形状 |

API Key 用 AES-256-GCM 加密，密钥与机器绑定。模型 ID 输入时会匹配内置的 `models-profile.json`，自动补全官方名称、上下文窗口、最大输出和能力标记；没收录的可以手填。也可以从任意 OpenAI 兼容端点 `GET /v1/models` 拉取模型批量添加。

默认聊天模型和默认嵌入模型分开配置，支持收藏、temperature / top-p / top-k、thinking 模式、图像输入、上下文窗口、最大输出，以及每轮对话的工具调用轮数。

## 外壳、启动与发布

- **原生窗口**：Windows 上是普通的系统窗口，原生标题栏带图标、应用名和最小化 / 最大化 / 关闭，浅色 / 深色会同步到系统标题栏和 DWM 边框；macOS 用 `titleBarStyle: hiddenInset` 加交通灯和一条自绘的 App / Edit 菜单条；Linux 用原生边框。
- **系统页面**：侧边栏 + 内容区。`/harness`（默认）、`/notes`、`/plugins`、`/plugins/:pluginId`、`/more/:tab`，`/login` 全窗口。
- **天气**：Open-Meteo + IP 定位，主进程缓存，通过 `window.api.weather` 暴露。
- **设置**：General（界面语言、主题、托盘、锁屏）、Models、Graph、System。插件管理在插件仓库的详情页。
- **本地化与主题**：中英文运行时切换；light / dark / auto，auto 按 6:00–18:00 切。
- **锁屏与托盘**：6 位数字密码锁屏；关窗可常驻托盘，单实例行为会聚焦已有窗口。
- **启动**：主窗口立刻创建并显示启动 splash（吉祥物、当前任务、进度），初始化完成后淡出；初始化失败在 splash 上报错，而不是留一个白窗。
- **故障处理**：renderer error boundary 提供 reload；渲染进程崩溃会重建主窗口；Crashpad 报告只落在本地 `userData/Crashpad/reports`，从不上传；PGlite 打不开时可以备份并从空库恢复。
- **发布**：版本从提交消息推导——`fix(...)` 是 patch、`feat(...)` 是 minor、`BREAKING CHANGE:` / `feat!:` 是 major，`[release:*]` 可覆盖；开发分支按版本命名，tag 带 `v` 前缀。三平台产物齐全、且打包后的沙箱通过 self-check，才真正发布；发布成功后自动提交 `chore(release): <version> [skip ci]` 回 main。
- **存储**：`userData/RytenBenchDB` 单 PGlite 集群；Drizzle schema 是 DDL 唯一来源，迁移生成到 `drizzle/` 启动时应用；工作区数据放 `<memoryPath>/workspace-<id>/…`，tool-result 详情和文件历史放 `userData`，不污染用户工作区。

## 现状

0.2.1 今天发布。从 0.1 走到这里，最大的收获不是功能列表变长，而是终于知道哪些能力该做进核、哪些该交出去做插件。边界划清之后，后面每加一个功能都轻松很多。

还有几件事没做完：应用本身不带内置插件，fresh install 的注册表是空的；hub 的发布和同步需要真实 Lattice 节点；沙箱在三个平台上的构建依赖各自的本地工具链，CI 里只跑打包后的 self-check。这些边界都写在 README 里，不藏着。

代码在 [github.com/Aitenry/RytenBench](https://github.com/Aitenry/RytenBench)。
