// data/projects.ts
export interface Project {
    id: number;
    title: string;
    descriptionKey: string;
    tech: string[];
    imageLight: string;
    imageDark: string;
    /** 仓库地址；无公开仓库（如已收购且仓库关闭）时留空，卡片不可点击 */
    github?: string;
    /** active = 开发中 / acquired = 已收购停止更新 */
    status: 'active' | 'acquired';
}

export const projects: Project[] = [
    {
        id: 1,
        title: 'RytenBench',
        descriptionKey: 'projects.rytenDescription',
        tech: ['Electron', 'React', 'TypeScript', 'AI'],
        imageLight: '/ryten-light.svg',
        imageDark: '/ryten-dark.svg',
        github: 'https://github.com/Aitenry/ryten-bench',
        status: 'active'
    },
    {
        id: 2,
        title: 'Lattice',
        descriptionKey: 'projects.latticeDescription',
        tech: ['Rust', 'React', 'PostgreSQL', 'Redis', 'NATS'],
        imageLight: '/lattice-light.svg',
        imageDark: '/lattice-dark.svg',
        github: 'https://github.com/Aitenry/lattice',
        status: 'active'
    },
    {
        id: 3,
        title: 'IIMS-By-AI',
        descriptionKey: 'projects.iimsDescription',
        tech: ['Java', 'Vue', 'SpringBoot', 'TypeScript', 'AI'],
        imageLight: '/iims-light.svg',
        imageDark: '/iims-dark.svg',
        status: 'acquired'
    }
];

export default projects;
