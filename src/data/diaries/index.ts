import DiaryPoemNight from './diary-poem-night.md?raw';
import DiaryFarewell from './diary-farewell.md?raw';
import DiaryRytenBench from './diary-rytenbench.md?raw';
import DiaryLattice from './diary-lattice.md?raw';

export interface Diary {
    id: string;
    title: string;
    date: string;
    weather?: string;
    mood?: string;
    excerpt: string;
    content: string;
    tags: string[];
}

export const diaries: Diary[] = [
    {
        id: '1',
        title: 'RytenBench 0.2.1',
        date: '2026-11-22',
        weather: '晴',
        mood: '踏实',
        excerpt: 'Notes、AI 助手、插件中心收成三个核心面，并接上 Lattice——插件终于能发布、安装、跨设备同步了。',
        content: DiaryRytenBench,
        tags: ['项目', 'AI', 'Electron', '工作台']
    },
    {
        id: '5',
        title: 'Lattice 0.5.0',
        date: '2026-11-22',
        weather: '晴',
        mood: '兴奋',
        excerpt: '一个不绑定业务语义的统一消息平台：多协议接入、离线补投、插件分发，也是 RytenBench 插件中心背后的那一层。',
        content: DiaryLattice,
        tags: ['项目', 'Rust', 'Lattice', '消息平台']
    },
    {
        id: '3',
        title: '题记-2020.12.28.夜',
        date: '2020-12-28',
        weather: '夜',
        mood: '别离',
        excerpt: '别离 - 亭院门前叶纷飞，落日西下人憔悴。',
        content: DiaryFarewell,
        tags: ['诗', '别离', '感悟']
    },
    {
        id: '4',
        title: '题记-2020.6.12.夜',
        date: '2020-06-12',
        weather: '夜',
        mood: '感伤',
        excerpt: '忆思首 - 吾坐台前思旧事，月光透雾照台前。',
        content: DiaryPoemNight,
        tags: ['诗', '感悟', '生活']
    }
];

export default diaries;
