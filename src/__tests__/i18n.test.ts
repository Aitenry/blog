// i18n 语言包一致性测试
//
// 把原先只在审计时跑一次的临时脚本固化为常驻测试：
// zh/en 两份语言包的键必须完全对齐，否则某种语言下会出现直接显示 key 的空白文案。
import {describe, expect, it} from 'vitest';
import en from '../i18n/locales/en';
import zh from '../i18n/locales/zh';

type Dict = Record<string, unknown>;

/** 把嵌套对象拍平成 'a.b.c' 形式的键集合 */
const flatten = (obj: Dict, prefix = ''): Map<string, unknown> => {
    const out = new Map<string, unknown>();
    for (const [key, value] of Object.entries(obj)) {
        const path = prefix ? `${prefix}.${key}` : key;
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            for (const [k, v] of flatten(value as Dict, path)) out.set(k, v);
        } else {
            out.set(path, value);
        }
    }
    return out;
};

const zhKeys = flatten(zh as Dict);
const enKeys = flatten(en as Dict);

describe('i18n 语言包', () => {
    it('zh 与 en 键数量一致', () => {
        expect(zhKeys.size).toBe(enKeys.size);
    });

    it('zh 中的每个键在 en 中都存在', () => {
        const missing = [...zhKeys.keys()].filter((k) => !enKeys.has(k));
        expect(missing).toEqual([]);
    });

    it('en 中的每个键在 zh 中都存在', () => {
        const missing = [...enKeys.keys()].filter((k) => !zhKeys.has(k));
        expect(missing).toEqual([]);
    });

    it('同名键的值类型一致（字符串/数组）', () => {
        const mismatched: string[] = [];
        for (const [key, zhValue] of zhKeys) {
            const enValue = enKeys.get(key);
            if (enValue === undefined) continue;
            const zhIsArray = Array.isArray(zhValue);
            const enIsArray = Array.isArray(enValue);
            if (zhIsArray !== enIsArray) {
                mismatched.push(`${key}: zh=${zhIsArray ? 'array' : typeof zhValue} en=${enIsArray ? 'array' : typeof enValue}`);
                continue;
            }
            if (zhIsArray && enIsArray && (zhValue as unknown[]).length !== (enValue as unknown[]).length) {
                mismatched.push(`${key}: 数组长度 zh=${(zhValue as unknown[]).length} en=${(enValue as unknown[]).length}`);
            }
        }
        expect(mismatched).toEqual([]);
    });

    it('没有空字符串文案', () => {
        const empty: string[] = [];
        for (const [key, value] of zhKeys) {
            if (typeof value === 'string' && value.trim() === '') empty.push(`zh:${key}`);
        }
        for (const [key, value] of enKeys) {
            if (typeof value === 'string' && value.trim() === '') empty.push(`en:${key}`);
        }
        expect(empty).toEqual([]);
    });

    it('插值占位符在两份语言包中一致', () => {
        const placeholders = (s: string) => (s.match(/\{\{\s*\w+\s*\}\}/g) ?? []).sort().join(',');
        const mismatched: string[] = [];
        for (const [key, zhValue] of zhKeys) {
            const enValue = enKeys.get(key);
            if (typeof zhValue !== 'string' || typeof enValue !== 'string') continue;
            if (placeholders(zhValue) !== placeholders(enValue)) {
                mismatched.push(key);
            }
        }
        expect(mismatched).toEqual([]);
    });
});
