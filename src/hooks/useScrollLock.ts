// hooks/useScrollLock.ts — 锁定页面滚动
// 抽出的原因：Navigation（搜索/移动菜单）与 PhotoGallery（灯箱）各自直接读写
// document.body.style.overflow，两个浮层同时存在时会互相把对方设的 'hidden' 覆盖成 ''，
// 导致「浮层还开着但页面能滚」或「浮层已关但页面滚不动」。
//
// 这里用模块级计数器 + 引用计数：第一个持有者上锁，最后一个释放时解锁，
// 且总是把 body 的 overflow 恢复成挂载前的原始值（而不是硬编码 ''）。
import {useEffect} from 'react';

let lockCount = 0;
let originalOverflow = '';

export function useScrollLock(locked: boolean): void {
    useEffect(() => {
        if (!locked) return;

        if (lockCount === 0) {
            originalOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
        }
        lockCount += 1;

        return () => {
            lockCount -= 1;
            if (lockCount === 0) {
                document.body.style.overflow = originalOverflow;
            }
        };
    }, [locked]);
}

export default useScrollLock;
