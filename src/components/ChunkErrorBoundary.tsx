// components/ChunkErrorBoundary.tsx — 懒加载/渲染失败的兜底
//
// 为什么需要它：chunkReload 能自动恢复大部分「部署换 hash」导致的 404，
// 但有两种情况它救不回来：
//   1. 冷却期内再次失败（自动刷新只做一次，防止死循环）；
//   2. sessionStorage 不可用，或用户网络极差时 chunk 反复拉取失败。
// 没有兜底时，React 会因为未捕获异常直接卸载整棵树 → 纯白屏，用户只能自己猜。
// 有了它至少给出「刷新重试 / 回首页」两条出路。
import {Component, type ErrorInfo, type ReactNode} from 'react';
import {isChunkLoadError, reloadForNewVersion} from '../utils/chunkReload';
import LoadErrorCard from './ui/LoadErrorCard';

interface Props {
    children: ReactNode;
    /** 路由变化时复位：否则用户点「回首页」后边界仍停在错误态，页面一直显示报错卡片 */
    resetKey: string;
    /** 展示文案由调用方注入，避免在边界里耦合 i18n 上下文 */
    title: string;
    desc: string;
    reloadLabel: string;
    homeLabel: string;
    onHome: () => void;
}

interface State {
    failed: boolean;
    /** 上次渲染时的 resetKey，用于判断是否需要复位 */
    key: string;
}

class ChunkErrorBoundary extends Component<Props, State> {
    state: State = {failed: false, key: ''};

    static getDerivedStateFromError(): Pick<State, 'failed'> {
        return {failed: true};
    }

    static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
        if (props.resetKey !== state.key) return {failed: false, key: props.resetKey};
        return null;
    }

    componentDidCatch(error: Error, info: ErrorInfo): void {
        // 保留现场：chunk 404 与真正的渲染 bug 需要区分排查
        console.error('[chunk-error-boundary]', isChunkLoadError(error) ? 'chunk-load' : 'render', error, info);
    }

    render(): ReactNode {
        if (!this.state.failed) return this.props.children;

        const {title, desc, reloadLabel, homeLabel, onHome} = this.props;

        return (
            <LoadErrorCard
                title={title}
                desc={desc}
                reloadLabel={reloadLabel}
                homeLabel={homeLabel}
                onReload={reloadForNewVersion}
                onHome={onHome}
            />
        );
    }
}

export default ChunkErrorBoundary;
