// utils/chunkReload.ts 的单元测试
//
// 锁定的线上故障：部署换掉 chunk hash 后，浏览器里缓存的旧 index.html
// 仍指向已删除的 assets/DiaryPage-xxxx.js，动态 import 404 →
// React.lazy 永远 pending → 点击没反应、页面卡在 LOADING。
// 这里覆盖「什么时候该自动刷新」「刷新 URL 怎么拼」「哪些错误算 chunk 失败」。
import {describe, expect, it} from 'vitest';
import {
    RELOAD_COOLDOWN_MS,
    RELOAD_PARAM,
    decideChunkFailure,
    isChunkLoadError,
    shouldAutoReload,
    stripReloadParam
} from '../utils/chunkReload';

describe('shouldAutoReload', () => {
    it('首次失败（没有历史记录）应当自动刷新', () => {
        expect(shouldAutoReload(1_000_000, null)).toBe(true);
    });

    it('sessionStorage 值损坏（NaN）时也按首次处理', () => {
        expect(shouldAutoReload(1_000_000, Number.NaN)).toBe(true);
    });

    it('冷却期内不重复刷新（防止死循环）', () => {
        const now = 1_000_000;
        expect(shouldAutoReload(now, now - 1_000)).toBe(false);
        expect(shouldAutoReload(now, now - RELOAD_COOLDOWN_MS + 1)).toBe(false);
    });

    it('超过冷却期后允许再刷新一次', () => {
        const now = 1_000_000;
        expect(shouldAutoReload(now, now - RELOAD_COOLDOWN_MS - 1)).toBe(true);
    });
});

describe('decideChunkFailure', () => {
    it('首次失败 → 自动刷新', () => {
        expect(decideChunkFailure(1_000_000, null)).toBe('reload');
    });

    it('冷却期内再次失败 → 把错误抛出去（交给 ErrorBoundary / catch 展示兜底卡片）', () => {
        // 关键：这里绝不能返回 reload，否则「刷新后依旧 404」会变成无限刷新
        expect(decideChunkFailure(1_000_000, 1_000_000 - 1_000)).toBe('propagate');
    });
});

describe('stripReloadParam', () => {
    it('去掉一次性参数，保留其它查询串', () => {
        expect(stripReloadParam(`?a=1&${RELOAD_PARAM}=123`)).toBe('?a=1');
        expect(stripReloadParam(`?${RELOAD_PARAM}=123&a=1`)).toBe('?a=1');
    });

    it('只剩一次性参数时返回空串（不留孤立的 ?）', () => {
        expect(stripReloadParam(`?${RELOAD_PARAM}=123`)).toBe('');
    });

    it('没有该参数时原样返回（包括空串）', () => {
        expect(stripReloadParam('?a=1')).toBe('?a=1');
        expect(stripReloadParam('')).toBe('');
    });

    it('参数名只是前缀相似时不误删', () => {
        expect(stripReloadParam('?__version=1')).toBe('?__version=1');
    });
});

describe('isChunkLoadError', () => {
    it('识别 Chromium 的动态 import 失败', () => {
        expect(
            isChunkLoadError(new TypeError('Failed to fetch dynamically imported module: https://x/assets/DiaryPage-1.js'))
        ).toBe(true);
    });

    it('识别 Firefox / Safari 的措辞', () => {
        expect(isChunkLoadError(new TypeError('error loading dynamically imported module'))).toBe(true);
        expect(isChunkLoadError(new Error('Importing a module script failed.'))).toBe(true);
    });

    it('普通运行时错误不算 chunk 失败', () => {
        expect(isChunkLoadError(new TypeError("Cannot read properties of undefined (reading 'map')"))).toBe(false);
        expect(isChunkLoadError(new Error('boom'))).toBe(false);
    });

    it('非 Error 值（字符串/undefined）不误判', () => {
        expect(isChunkLoadError('Failed to fetch dynamically imported module')).toBe(false);
        expect(isChunkLoadError(undefined)).toBe(false);
        expect(isChunkLoadError(null)).toBe(false);
    });
});
