// data/diaries/index.ts — 日记元数据（列表页/搜索/导航使用）
//
// ⚠️ 正文不在此引入，原因同 articles/index.ts：
// diaries 被 Navigation / HomeSection / DiarySection 引用，正文若写死在这里会全部进首屏包。
import type {Diary} from '../../types/app';

export type {Diary};

export const diaries: Diary[] = [
    {
        id: '1',
        title: 'RytenBench：一个本地优先的桌面工作台',
        date: '2026-11-22',
        weather: '晴',
        mood: '踏实',
        excerpt: '三个核心面加可卸载的插件体系，数据落在本地 PGlite。',
        tags: ['项目', 'Electron', 'AI', '架构']
    },
    {
        id: '2',
        title: 'Lattice：多协议消息传输平台',
        date: '2026-11-22',
        weather: '晴',
        mood: '兴奋',
        excerpt: '单二进制 Rust 节点，多协议接入、离线补投与无状态下载面。',
        tags: ['项目', 'Rust', '分布式', '消息平台']
    },
    {
        id: '3',
        title: '题记-2020.12.28.夜',
        date: '2020-12-28',
        weather: '夜',
        mood: '别离',
        excerpt: '别离 - 亭院门前叶纷飞，落日西下人憔悴。',
        tags: ['诗', '别离', '感悟']
    },
    {
        id: '4',
        title: '题记-2020.6.12.夜',
        date: '2020-06-12',
        weather: '夜',
        mood: '感伤',
        excerpt: '忆思首 - 吾坐台前思旧事，月光透雾照台前。',
        tags: ['诗', '感悟', '生活']
    }
];

/** 按 id 懒加载正文 */
export const loadDiaryContent = async (id: string): Promise<string | undefined> => {
    switch (id) {
        case '1':
            return (await import('./diary-rytenbench.md?raw')).default;
        case '2':
            return (await import('./diary-lattice.md?raw')).default;
        case '3':
            return (await import('./diary-farewell.md?raw')).default;
        case '4':
            return (await import('./diary-poem-night.md?raw')).default;
        default:
            return undefined;
    }
};

export default diaries;
