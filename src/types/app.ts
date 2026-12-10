// app.ts
import type React from "react";

export interface NavProps {
    activeSection: string;
    isDarkMode: boolean;
    onToggleTheme: () => void;
    handleNavClick: (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
}

/**
 * 文章元数据。
 *
 * 注意这里没有 content 字段：正文体积大（单篇最大 81KB），
 * 由 data/articles/index.ts 的 loadArticleContent() 在详情页动态 import，
 * 避免被打进首屏包。
 */
export interface Article {
    id: string;
    title: string;
    date: string;
    excerpt: string;
    tags: string[];
}

/** 日记元数据，正文同样按需加载（见 loadDiaryContent） */
export interface Diary {
    id: string;
    title: string;
    date: string;
    weather?: string;
    mood?: string;
    excerpt: string;
    tags: string[];
}
