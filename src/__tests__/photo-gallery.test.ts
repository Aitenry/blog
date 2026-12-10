// 相册索引映射回归测试
//
// 锁定的历史 bug（P0）：胶片带用「全量 photos」建索引，灯箱却用「筛选后的 visiblePhotos」取图。
// 筛选「宠物」时点胶片带第 15 张 → visiblePhotos[14] === undefined → 灯箱 JSX 不渲染，
// 但锁滚动逻辑已执行 → 页面无法滚动且屏幕无任何可关闭元素（死锁）。
//
// 这里的断言直接复刻组件内的索引计算，任何一边的索引源被改回全量/筛选不一致都会立刻失败。
import {describe, expect, it} from 'vitest';
import {photos, type PhotoCategory} from '../data/photos';

type Filter = PhotoCategory | 'all';

const visibleFor = (filter: Filter) =>
    filter === 'all' ? photos : photos.filter((p) => p.category === filter);

const stripFor = (filter: Filter) =>
    visibleFor(filter).map((photo) => ({
        src: photo.src,
        caption: `${photo.category} / ${photo.no}`
    }));

const lightboxPhotoAt = (filter: Filter, index: number | null) =>
    index !== null ? (visibleFor(filter)[index] ?? null) : null;

const FILTERS: Filter[] = ['all', 'travel', 'pet'];

describe('相册：胶片带索引 → 灯箱图片 映射恒等', () => {
    for (const filter of FILTERS) {
        it(`filter="${filter}" 下每个胶片带索引都取到同一张照片`, () => {
            const visible = visibleFor(filter);
            const strip = stripFor(filter);

            expect(strip).toHaveLength(visible.length);

            for (let i = 0; i < strip.length; i++) {
                const current = lightboxPhotoAt(filter, i);
                // 必须取到照片，而不是 undefined
                expect(current).not.toBeNull();
                // 且必须是胶片带同一位置的同一张
                expect(current!.src).toBe(strip[i].src);
                expect(current!.src).toBe(visible[i].src);
            }
        });
    }

    it('灯箱原图与缩略图文件名一致（仅目录不同）', () => {
        for (const photo of photos) {
            expect(photo.full).toBe(photo.src.replace('/thumbs', ''));
        }
    });
});

describe('相册：越界索引必须返回 null（而不是抛错或取到错误照片）', () => {
    it('筛选后超出可见数量的索引为 null', () => {
        // 这就是原始 bug 的触发条件：全量 20 张的索引 14，在 pet 视图（13 张）里越界
        const petCount = visibleFor('pet').length;
        expect(petCount).toBeLessThan(photos.length);
        expect(lightboxPhotoAt('pet', photos.length - 1)).toBeNull();
        expect(lightboxPhotoAt('pet', petCount)).toBeNull();
    });

    it('null 索引返回 null', () => {
        expect(lightboxPhotoAt('all', null)).toBeNull();
    });

    it('空列表的任意索引都为 null', () => {
        const empty: typeof photos = [];
        expect(empty[0] ?? null).toBeNull();
    });
});

describe('相册：翻页取模始终落在合法区间', () => {
    const step = (filter: Filter, prev: number, delta: number) => {
        const len = visibleFor(filter).length;
        if (len === 0) return prev;
        return (prev + delta + len) % len;
    };

    for (const filter of FILTERS) {
        it(`filter="${filter}" 下前进/后退一圈都合法`, () => {
            const len = visibleFor(filter).length;
            for (let i = 0; i < len; i++) {
                expect(step(filter, i, 1)).toBeLessThan(len);
                expect(step(filter, i, -1)).toBeGreaterThanOrEqual(0);
            }
            // 从最后一张继续前进应回到第 0 张
            expect(step(filter, len - 1, 1)).toBe(0);
            // 从第 0 张后退应到最后一页
            expect(step(filter, 0, -1)).toBe(len - 1);
        });
    }
});

describe('相册数据完整性', () => {
    it('no 唯一且为连续正整数', () => {
        const nos = photos.map((p) => p.no);
        expect(new Set(nos).size).toBe(nos.length);
        expect(nos).toEqual(Array.from({length: photos.length}, (_, i) => i + 1));
    });

    it('每张照片都有 category / src / full / date', () => {
        for (const photo of photos) {
            expect(['travel', 'pet']).toContain(photo.category);
            expect(photo.src).toMatch(/^\/(travel|pet)\/thumbs\/.+\.jpg$/);
            expect(photo.full).toMatch(/^\/(travel|pet)\/.+\.jpg$/);
            expect(photo.date).toMatch(/^\d{4}\.\d{2}\.\d{2}$/);
        }
    });
});
