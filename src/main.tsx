import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import './i18n/config'
import App from './App.tsx'
import {installChunkReloadGuard, stripReloadParam} from './utils/chunkReload'

// ── 部署自愈（必须最先安装，早于任何动态 import）──
// 线上故障复盘：新版本换掉 chunk hash 后，浏览器里缓存的旧 index.html
// 仍指向已删除的 assets/DiaryPage-xxxx.js，点开详情页 → 404 → 永久 LOADING。
// 这里接管 vite:preloadError，自动带缓存击穿参数刷新一次（带冷却期，不会死循环）。
installChunkReloadGuard()

/** 去掉上一轮自愈刷新留下的 __v 参数，避免地址栏挂着脏 query */
const stripReload = (url: string): string => {
    const qIndex = url.indexOf('?')
    if (qIndex < 0) return url
    const hashIndex = url.indexOf('#', qIndex)
    const search = url.slice(qIndex, hashIndex < 0 ? undefined : hashIndex)
    const rest = url.slice(hashIndex < 0 ? url.length : hashIndex)
    const clean = stripReloadParam(search)
    return clean === search ? url : url.slice(0, qIndex) + clean + rest
}

// ── 路由恢复（必须在 React 渲染前执行）──

// 1) GitHub Pages SPA 回退：直接访问 /articles 等路径时，
//    服务器返回 404.html，它把目标路径存入 sessionStorage 并跳回根路径。
//    这里把真实路径恢复回地址栏，让 BrowserRouter 正确路由。
const redirect = sessionStorage.getItem('redirect')
if (redirect) {
    sessionStorage.removeItem('redirect')
    // 只接受站内绝对路径：以单个 / 开头，且第二个字符不是 / 或 \。
    // 否则 '//evil.com' 这类协议相对 URL 会让 replaceState 抛 SecurityError 并导致白屏。
    if (/^\/(?![/\\])/.test(redirect)) {
        window.history.replaceState(null, '', stripReload(redirect))
    }
}

// 2) 旧版 hash 链接迁移：#/articles → /articles
if (window.location.hash.startsWith('#/')) {
    window.history.replaceState(null, '', window.location.hash.slice(1))
}

// 3) 清掉自愈刷新留下的 __v（放在路由恢复之后：404.html 回填的路径里也可能带着它）
const cleanUrl = stripReload(window.location.pathname + window.location.search + window.location.hash)
if (cleanUrl !== window.location.pathname + window.location.search + window.location.hash) {
    window.history.replaceState(null, '', cleanUrl)
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App/>
    </StrictMode>,
)
