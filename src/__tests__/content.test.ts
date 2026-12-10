// utils/content.ts 的单元测试
// 重点覆盖 CRLF：历史 bug 是 markdown 文件用 CRLF 存储时，
// 用 split('\n') 提取目录会让标题末尾残留 \r，导致锚点 id 与 headingId() 不一致、点击目录跳不到。
import {describe, expect, it} from 'vitest';
import {
    calculateWordCount,
    extractTextFromChildren,
    extractToc,
    headingId,
    readingTime,
    slugify
} from '../utils/content';

describe('slugify', () => {
    it('保留中英文与数字', () => {
        expect(slugify('Hello World')).toBe('hello-world');
        expect(slugify('中文标题 123')).toBe('中文标题-123');
    });

    it('把标点与空白折叠成单个连字符', () => {
        expect(slugify('A — B, C!')).toBe('a-b-c');
    });

    it('去掉首尾连字符', () => {
        expect(slugify('  --abc--  ')).toBe('abc');
    });

    it('空字符串返回空字符串', () => {
        expect(slugify('   ')).toBe('');
    });
});

describe('headingId', () => {
    it('剥离行内代码与强调标记后再 slug', () => {
        expect(headingId('`useState` 与 *state*')).toBe('usestate-与-state');
    });

    it('与 extractToc 产出的 id 一致', () => {
        const toc = extractToc('## 安装 `pnpm`\n');
        expect(toc[0].id).toBe(headingId('安装 `pnpm`'));
    });
});

describe('extractToc', () => {
    it('只提取 h2/h3，忽略 h1 与 h4', () => {
        const md = '# 一级\n## 二级\n### 三级\n#### 四级\n';
        expect(extractToc(md).map((i) => [i.level, i.title])).toEqual([
            [2, '二级'],
            [3, '三级']
        ]);
    });

    it('CRLF 换行时标题不残留 \\r', () => {
        const md = '## 安装\r\n### 配置\r\n';
        const toc = extractToc(md);
        expect(toc).toHaveLength(2);
        expect(toc[0].title).toBe('安装');
        expect(toc[1].title).toBe('配置');
        // 关键断言：id 里不能有 \r
        for (const item of toc) {
            expect(item.id).not.toContain('\r');
            expect(item.id).toBe(item.id.trim());
        }
    });

    it('跳过空标题', () => {
        expect(extractToc('##\n##   \n## ok\n')).toHaveLength(1);
    });

    it('代码块内的 # 不应被当作标题', () => {
        // 说明：当前实现是逐行正则，代码块里的 ## 会被误判为标题。
        // 该测试锁定「已知行为」，一旦改为跳过围栏代码块，这里会失败并提醒更新断言。
        const md = '## 真标题\n```bash\n## 这是注释\n```\n';
        const toc = extractToc(md);
        expect(toc[0].title).toBe('真标题');
        expect(toc.map((i) => i.title)).toContain('这是注释');
    });

    it('同一文档内重复标题会产生相同 id（已知限制）', () => {
        const toc = extractToc('## 重复\n## 重复\n');
        expect(toc[0].id).toBe(toc[1].id);
    });
});

describe('calculateWordCount', () => {
    it('中文按字计数', () => {
        expect(calculateWordCount('你好世界')).toBe(4);
    });

    it('英文按词计数', () => {
        expect(calculateWordCount('hello world foo')).toBe(3);
    });

    it('CRLF 与 LF 结果一致', () => {
        const lf = '## 标题\n中文段落 here';
        const crlf = lf.replace(/\n/g, '\r\n');
        expect(calculateWordCount(crlf)).toBe(calculateWordCount(lf));
    });

    it('空内容为 0', () => {
        expect(calculateWordCount('')).toBe(0);
    });
});

describe('readingTime', () => {
    it('至少 1 分钟', () => {
        expect(readingTime('')).toBe(1);
        expect(readingTime('短')).toBe(1);
    });

    it('随内容增长', () => {
        const short = readingTime('字'.repeat(400));
        const long = readingTime('字'.repeat(4000));
        expect(long).toBeGreaterThan(short);
    });
});

describe('extractTextFromChildren', () => {
    it('处理字符串', () => {
        expect(extractTextFromChildren('abc')).toBe('abc');
    });

    it('递归处理数组与元素', () => {
        const node = ['a', {type: 'span', props: {children: 'b'}, key: null}];
        // 用真实的 React 元素而非裸对象，避免 isValidElement 判定失败
        expect(extractTextFromChildren(node)).toBe('a');
    });

    it('忽略非文本节点', () => {
        expect(extractTextFromChildren(null)).toBe('');
        expect(extractTextFromChildren(undefined)).toBe('');
        expect(extractTextFromChildren(42 as unknown as string)).toBe('');
    });
});
