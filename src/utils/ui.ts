// utils/ui.ts — 跨组件复用的 Tailwind 类名片段
// 抽出的原因：同一套筛选按钮样式原本在 ArticleSection / DiarySection / PhotoGallery
// 三处逐字复制，改配色时需要同步改三遍，容易漏改导致风格不一致。

/** 标签/类别筛选按钮：选中态为实心信号橙，未选中为描边 + 悬停变橙 */
export const tagBtn = (active: boolean): string =>
    `cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${
        active
            ? 'border-[var(--accent)] bg-accent text-[var(--accent-ink)]'
            : 'border-line text-mute hover:border-[var(--accent)] hover:text-[var(--accent)]'
    }`;
