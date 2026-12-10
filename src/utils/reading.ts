// utils/reading.ts — 列表页用的阅读时长估算
//
// 列表页不应为了算「几分钟读完」而加载全文：正文现在按需加载，
// 这里用 excerpt 长度 + 标题给出一个稳定的近似值。
// 详情页仍用真实正文计算（utils/content.ts 的 readingTime）。

/**
 * 依据摘要估算阅读时长（分钟）。
 * 中文按 400 字/分，英文按 200 词/分，最少 1 分钟。
 * 摘要只有一句话，因此对正文长度做了经验放大（约 25 倍）。
 */
export const estimateReadingTime = (excerpt: string): number => {
    const chineseChars = (excerpt.match(/[\u4e00-\u9fa5]/g) || []).length;
    const englishWords = excerpt
        .replace(/[\u4e00-\u9fa5]/g, ' ')
        .split(/\s+/)
        .filter((word) => /[a-z0-9]/i.test(word)).length;

    // 摘要 ≈ 正文的 1/25，按此换算再取整
    const minutes = (chineseChars * 25) / 400 + (englishWords * 25) / 200;
    return Math.max(1, Math.round(minutes));
};

export default estimateReadingTime;
