// data/articles/index.ts — 文章元数据（列表页/搜索/导航使用）
//
// ⚠️ 正文刻意不在这里引入：早期实现把 `import content from './xxx.md?raw'` 写在元数据数组里，
// 而 articles 被 Navigation / HomeSection / ArticleSection 引用，导致全部正文（约 96KB）
// 被打进首屏 app chunk，首页为此多下载近 100KB 无用的 markdown。
//
// 现在正文通过 loadArticleContent() 动态 import，只有文章详情页才会按需加载。
import type {Article} from '../../types/app';

export type {Article};

export const articles: Article[] = [
    {
        id: '1',
        title: 'Python 编程指南',
        date: '2024-03-15',
        excerpt: 'Python 基础语法和编程技巧指南。',
        tags: ['Python', 'Programming', 'Beginner']
    },
    {
        id: '2',
        title: 'Git 分支命名规则',
        date: '2024-03-10',
        excerpt: '规范化的 Git 分支命名规范和最佳实践。',
        tags: ['Git', 'Version Control', 'Best Practices']
    }
];

/** 按 id 懒加载正文（动态 import 会为每篇文章单独打出一个 chunk） */
export const loadArticleContent = async (id: string): Promise<string | undefined> => {
    switch (id) {
        case '1':
            return (await import('./article-python.md?raw')).default;
        case '2':
            return (await import('./article-git.md?raw')).default;
        default:
            return undefined;
    }
};

export default articles;
