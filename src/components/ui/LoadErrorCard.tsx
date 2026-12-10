// components/ui/LoadErrorCard.tsx — 资源加载失败的统一提示卡片
//
// 复用方：
//   1. ChunkErrorBoundary（懒加载页面 chunk 404，整棵 React 子树崩了）
//   2. ArticlePage / DiaryPage（正文 markdown chunk 404，只卡在骨架屏）
// 两处外观必须一致，否则同一个故障在站内出现两种样子。
import {RiRefreshLine, RiArrowLeftLine} from '@remixicon/react';
import type {FC} from 'react';

interface LoadErrorCardProps {
    title: string;
    desc: string;
    reloadLabel: string;
    homeLabel: string;
    onReload: () => void;
    onHome: () => void;
    /** 嵌在正文流里时用紧凑高度；整页兜底时占 70vh */
    compact?: boolean;
}

const LoadErrorCard: FC<LoadErrorCardProps> = ({
    title,
    desc,
    reloadLabel,
    homeLabel,
    onReload,
    onHome,
    compact = false
}) => {
    return (
        <div
            className={`flex items-center justify-center px-4 ${compact ? 'min-h-[40vh] py-8' : 'min-h-[70vh]'}`}
        >
            <div className="w-full max-w-md border border-line bg-[var(--paper)] p-8 shadow-[8px_8px_0_0_var(--ink)] sm:p-10">
                <p className="eyebrow text-accent">ERROR — LOAD FAILED</p>
                <h1 className="mt-4 font-display text-3xl font-semibold">{title}</h1>
                <p className="mt-3 text-sm leading-relaxed text-mute">{desc}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <button
                        onClick={onReload}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[var(--ink)] bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-[var(--accent)] hover:bg-accent hover:text-[var(--accent-ink)]"
                    >
                        <RiRefreshLine size={15}/>
                        {reloadLabel}
                    </button>
                    <button
                        onClick={onHome}
                        className="inline-flex cursor-pointer items-center gap-2 border border-line px-5 py-2.5 text-sm font-semibold transition-colors duration-300 hover:border-[var(--ink)]"
                    >
                        <RiArrowLeftLine size={15}/>
                        {homeLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoadErrorCard;
