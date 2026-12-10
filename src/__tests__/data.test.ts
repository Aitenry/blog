// 数据层测试：元数据与正文分离（按需加载）
//
// 锁定的历史问题：正文曾以 `import md from './xxx.md?raw'` 写在元数据数组里，
// 而 articles/diaries 被 Navigation / HomeSection / ArticleSection 引用，
// 导致全部正文（约 110KB）被打进首屏 app chunk。
// 现在元数据不再含 content 字段，正文通过 loadXxxContent() 动态 import。
import {describe, expect, it} from 'vitest';
import {articles, loadArticleContent} from '../data/articles';
import {diaries, loadDiaryContent} from '../data/diaries';

describe('文章数据层', () => {
    it('元数据不含正文（防止正文被打进首屏包）', () => {
        for (const article of articles) {
            expect(article).not.toHaveProperty('content');
        }
    });

    it('元数据字段完整', () => {
        for (const article of articles) {
            expect(article.id).toMatch(/^\d+$/);
            expect(article.title.length).toBeGreaterThan(0);
            expect(article.excerpt.length).toBeGreaterThan(0);
            expect(article.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
            expect(article.tags.length).toBeGreaterThan(0);
        }
    });

    it('id 唯一', () => {
        const ids = articles.map((a) => a.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    it('每个 id 都能加载到非空正文', async () => {
        for (const article of articles) {
            const md = await loadArticleContent(article.id);
            expect(typeof md).toBe('string');
            expect((md ?? '').length).toBeGreaterThan(0);
        }
    });

    it('未知 id 返回 undefined', async () => {
        expect(await loadArticleContent('does-not-exist')).toBeUndefined();
    });
});

describe('日记数据层', () => {
    it('元数据不含正文', () => {
        for (const diary of diaries) {
            expect(diary).not.toHaveProperty('content');
        }
    });

    it('id 唯一且连续（修复过 id 跳号导致 /diary/2 落到 404 的问题）', () => {
        const ids = diaries.map((d) => Number(d.id)).sort((a, b) => a - b);
        expect(new Set(ids).size).toBe(ids.length);
        expect(ids).toEqual(Array.from({length: diaries.length}, (_, i) => i + 1));
    });

    it('每个 id 都能加载到非空正文', async () => {
        for (const diary of diaries) {
            const md = await loadDiaryContent(diary.id);
            expect(typeof md).toBe('string');
            expect((md ?? '').length).toBeGreaterThan(0);
        }
    });

    it('未知 id 返回 undefined', async () => {
        expect(await loadDiaryContent('nope')).toBeUndefined();
    });
});
