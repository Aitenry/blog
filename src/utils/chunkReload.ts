// utils/chunkReload.ts — 部署换 hash 之后的自动恢复
//
// 背景（线上真实故障）：
//   GitHub Pages 给 index.html 的缓存头是 `cache-control: max-age=600`。
//   发布新版本后，浏览器里残留的旧 index.html 仍然引用旧文件名
//   （assets/app-Cb62b5hb.js、assets/DiaryPage-DR1IpsYz.js…），
//   而这些文件在新一次部署里已经被删除 → 动态 import 直接 404。
//   表现就是「点击没反应」：React.lazy 的 Promise 永远不会 resolve，
//   Suspense 一直停在 LOADING，控制台抛出
//   `TypeError: Failed to fetch dynamically imported module`。
//   普通刷新有时也拿不到新 HTML（10 分钟缓存窗口内不会回源）。
//
// 处理策略：
//   1. 监听 Vite 的 `vite:preloadError`（所有被 Vite 重写的动态 import 都会派发它）；
//   2. 冷却期内允许自动刷新时：preventDefault + 带一次性参数刷新，绕开 HTML 缓存；
//   3. 冷却期内（已经刷过一次还是失败）**不** preventDefault，
//      让错误继续抛出去 —— 页面级由 ChunkErrorBoundary 兜住、正文级由 .catch 兜住，
//      两边都能给用户一个「刷新重试 / 回首页」的出口，而不是无限 LOADING。

const RELOAD_KEY = 'chunk-reload-at';

/** 自动刷新冷却期：这段时间内最多自动刷新一次，之后交给用户手动刷新 */
export const RELOAD_COOLDOWN_MS = 30_000;

/** 一次性缓存击穿参数，刷新后由 stripReloadParam() 从地址栏清掉 */
export const RELOAD_PARAM = '__v';

/**
 * 是否值得再自动刷新一次。
 * lastAt 为 null / NaN（sessionStorage 被禁用或值损坏）时视为「从没刷新过」。
 */
export const shouldAutoReload = (now: number, lastAt: number | null): boolean => {
    if (lastAt === null || Number.isNaN(lastAt)) return true;
    return now - lastAt > RELOAD_COOLDOWN_MS;
};

/** 拿到一次 chunk 失败后该做什么：自动刷新，还是把错误交回调用方 */
export type ChunkFailureAction = 'reload' | 'propagate';

export const decideChunkFailure = (now: number, lastAt: number | null): ChunkFailureAction =>
    shouldAutoReload(now, lastAt) ? 'reload' : 'propagate';

/** 从查询串里去掉一次性参数，返回可直接用于 replaceState 的 search（含前导 ?） */
export const stripReloadParam = (search: string): string => {
    if (!search || !search.includes(`${RELOAD_PARAM}=`)) return search;
    const params = new URLSearchParams(search);
    params.delete(RELOAD_PARAM);
    const rest = params.toString();
    return rest ? `?${rest}` : '';
};

const readLastReload = (): number | null => {
    try {
        const raw = sessionStorage.getItem(RELOAD_KEY);
        return raw === null ? null : Number(raw);
    } catch {
        return null;
    }
};

const writeLastReload = (at: number): void => {
    try {
        sessionStorage.setItem(RELOAD_KEY, String(at));
    } catch {
        /* 隐私模式下 sessionStorage 可能不可用，忽略即可 */
    }
};

/** 重新拉取 index.html 与全部 chunk（URL 追加一次性参数，保证不回落到缓存的旧 HTML） */
export const reloadForNewVersion = (): void => {
    const now = Date.now();
    writeLastReload(now);
    const {pathname, search, hash} = window.location;
    const sep = search ? '&' : '?';
    window.location.replace(`${pathname}${search}${sep}${RELOAD_PARAM}=${now}${hash}`);
};

/** 判断一个 rejection 是否属于「chunk 拉不下来」 */
export const isChunkLoadError = (reason: unknown): boolean => {
    if (!(reason instanceof Error)) return false;
    return /dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
        reason.message
    );
};

/**
 * 安装自愈监听。必须在任何动态 import 之前调用（见 src/main.tsx）。
 * 返回卸载函数，便于测试。
 */
export const installChunkReloadGuard = (): (() => void) => {
    const onPreloadError = (event: Event): void => {
        if (decideChunkFailure(Date.now(), readLastReload()) === 'reload') {
            // 阻止 Vite 继续 throw：反正马上整页重载，没必要再走一遍错误链
            event.preventDefault();
            reloadForNewVersion();
        }
        // propagate 分支：故意什么都不做，让错误抛给 React 错误边界 / 调用方 catch
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent): void => {
        if (!isChunkLoadError(event.reason)) return;
        if (decideChunkFailure(Date.now(), readLastReload()) === 'reload') reloadForNewVersion();
    };

    window.addEventListener('vite:preloadError', onPreloadError);
    window.addEventListener('unhandledrejection', onUnhandledRejection);

    return () => {
        window.removeEventListener('vite:preloadError', onPreloadError);
        window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
};
