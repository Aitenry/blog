# 琉璃博客 · Aitenry Blog

> 写代码，也写生活。

基于 React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion 的个人博客。
**编辑部风格**：衬线大标题 + 等宽标签 + 单一信号橙 + 暖纸底色 + 噪点纹理，
参考 [Reeoo](https://reeoo.com/style/minimalism/) 极简画廊与优秀个人站的排版语言，刻意去除 AI 模板感。

## ✨ 特性

- **编辑排版**：Fraunces 衬线标题（斜体强调）+ Space Grotesk 正文 + JetBrains Mono 标签
- **单一强调色**：信号橙（`#FF4D00`），暖纸/墨双主题，无渐变无玻璃拟态
- **动效克制**：跑马灯彩带、滚动入场、行悬停斜体/变橙、闪烁块光标、噪点纹理
- **文章与日记**：行式索引 + 标签筛选；详情页终端风代码块（`❯ language` + 复制）、
  目录滚动高亮 + 阅读进度百分比、字数/阅读时长、上下篇切换
- **全局搜索**：`⌘K / Ctrl+K` 唤起，键盘导航（↑↓ 选择 · ⏎ 打开 · ESC 关闭），
  等宽输入 + 硬阴影弹层，实时搜索文章与日记
- **主题切换**：localStorage 持久化，默认跟随系统
- **i18n**：中英文自动切换
- **性能**：详情页懒加载 + vendor 分包

## 🚀 开发

```bash
pnpm install
pnpm dev        # 启动开发服务器
pnpm build      # 类型检查 + 生产构建
pnpm lint       # ESLint
pnpm test       # Vitest（单元 + 回归测试）
pnpm verify     # tsc + eslint + vitest 一次跑完
pnpm preview    # 预览生产构建
```

## 📁 目录结构

```
src/
├── components/
│   ├── ui/               # 编辑风格 UI 组件（Eyebrow/Reveal/Marquee/CountUp…）
│   ├── Navigation.tsx    # 导航（搜索 / 主题 / 全屏移动端菜单）
│   ├── Footer.tsx        # 页脚（大号衬线致谢）
│   ├── MarkdownContent.tsx  # Markdown 渲染 + 终端代码块
│   ├── TocPanel.tsx      # 目录（详情页侧栏）
│   ├── TocList.tsx       # 目录列表（移动端折叠）
│   └── *Section.tsx      # 首页/列表页各板块
├── pages/                # 路由页面（详情页懒加载）
├── data/                 # 文章 / 日记 / 技能 / 项目数据（元数据与正文分离）
├── hooks/                # usePageTitle / useScrollLock
├── i18n/                 # 中英文语言包
├── __tests__/            # Vitest 单元与回归测试
└── utils/
    ├── content.ts        # 词数 / 阅读时长 / 锚点 / 目录提取
    ├── reading.ts        # 列表页阅读时长估算（不加载正文）
    └── ui.ts             # 共享类名片段（tagBtn）
```

## ⚠️ 新增文章 / 日记时必做

正文**不要**写进元数据数组。`data/articles/index.ts` 与 `data/diaries/index.ts` 只导出元数据
（id / title / date / excerpt / tags），正文通过 `loadArticleContent()` / `loadDiaryContent()`
动态 `import('./xxx.md?raw')` 加载。

原因：这两个数组被 `Navigation`、`HomeSection`、`ArticleSection` 引用，属于首屏依赖。
若把 `import md from './x.md?raw'` 写进元数据，**全部正文都会被打进首屏 app chunk**
（曾因此多下载约 110KB 源码 / 36KB gzip）。

新增一篇内容的步骤：

1. 在 `data/articles/`（或 `data/diaries/`）放入 markdown 文件
2. 在对应 `index.ts` 的数组里追加**元数据**（不含 content）
3. 在 `loadXxxContent()` 的 `switch` 里加一个 `case`，返回动态 import

`src/__tests__/data.test.ts` 会校验「每个 id 都能加载到非空正文」，漏加 case 会直接测试失败。

## ⚠️ 新增页面时必做

`public/404.html` 内联脚本维护了一份**合法路由白名单**，用于 GitHub Pages 的 SPA 回退：
服务器对未知路径返回 404.html，它把路径存进 sessionStorage 再跳回根路径，由 `src/main.tsx` 还原。

因此**新增/改名路由时，必须同步修改两处**：

1. `src/App.tsx` 的 `<Route>` 表
2. `public/404.html` 里的 `valid` 判断

漏改第 2 步的后果：站内跳转正常，但用户**直接访问或刷新**该路径会看到 404 页。

## 🛠 技术栈

React 19 · Vite 7 · TypeScript · Tailwind CSS v4 · Framer Motion 12 ·
React Router 7 · React Markdown · highlight.js · Remix Icon · i18next
