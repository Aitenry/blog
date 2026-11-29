// components/ProjectsSection.tsx — 开源项目：细线网格块
import type {ElementType, FC} from 'react';
import {RiArrowRightLine, RiGithubFill} from '@remixicon/react';
import {useTranslation} from 'react-i18next';
import {projects} from '../data/projects';
import type {Project} from '../data/projects';
import Reveal from './ui/Reveal';
import SectionTitle from './ui/SectionTitle';

interface ProjectCardProps {
    project: Project;
    isDarkMode: boolean;
}

const ProjectCard: FC<ProjectCardProps> = ({project, isDarkMode}) => {
    const {t} = useTranslation();
    const hasRepo = Boolean(project.github);
    const isActive = project.status === 'active';
    // 有仓库时整张卡片是外链；无仓库（已收购/仓库关闭）时退化为普通容器，避免死链
    const Wrapper: ElementType = hasRepo ? 'a' : 'div';
    const wrapperProps = hasRepo
        ? {href: project.github, target: '_blank', rel: 'noopener noreferrer'}
        : {};

    return (
        <Wrapper
            {...wrapperProps}
            className={`group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors duration-300 sm:p-7 ${
                hasRepo ? 'hover:bg-soft' : ''
            }`}
        >
            {/* 封面：hover 时轻微推近，底部信号橙细线自左展开 */}
            <div className="relative aspect-[16/9] overflow-hidden border border-line">
                <img
                    src={isDarkMode ? project.imageDark : project.imageLight}
                    alt={`${project.title} — ${t(project.descriptionKey)}`}
                    width={600}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                        hasRepo ? 'group-hover:scale-[1.04]' : ''
                    }`}
                />
                {hasRepo && (
                    <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                )}
            </div>

            {/* 状态 + 编号 */}
            <div className="mt-5 flex items-center justify-between gap-4">
                <span className="flex items-center gap-2">
                    <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${isActive ? 'bg-[var(--accent)]' : 'bg-[var(--mute)]'}`}
                    />
                    <span className="eyebrow text-mute">
                        {isActive ? t('projects.statusActive') : t('projects.statusAcquired')}
                    </span>
                </span>
                <span className="font-mono text-[11px] text-mute">
                    NO.{String(project.id).padStart(2, '0')}
                </span>
            </div>

            <h3
                className={`mt-3 font-display text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-[28px] ${
                    hasRepo ? 'group-hover:text-[var(--accent)]' : ''
                }`}
            >
                {project.title}
            </h3>

            <p className="mt-2 line-clamp-2 leading-relaxed text-mute">
                {t(project.descriptionKey)}
            </p>

            {/* 技术标签：细线分隔的等宽短句，比方框更轻 */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-wide text-mute">
                {project.tech.map((tech, i) => (
                    <li key={tech} className="flex items-center gap-2.5">
                        {i > 0 && (
                            <span aria-hidden="true" className="h-2.5 w-px bg-[var(--line)]"/>
                        )}
                        <span
                            className={
                                hasRepo ? 'transition-colors duration-300 group-hover:text-[var(--ink)]' : ''
                            }
                        >
                            {tech}
                        </span>
                    </li>
                ))}
            </ul>

            {/* 页脚：整卡已可点，这里用 span 避免 <a> 嵌套 */}
            <div className="mt-auto pt-8">
                <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
                    {hasRepo ? (
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                            <span className="relative">
                                {t('projects.viewProject')}
                                <span
                                    aria-hidden="true"
                                    className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100"
                                />
                            </span>
                            <RiArrowRightLine
                                size={15}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </span>
                    ) : (
                        <span className="font-mono text-[11px] uppercase tracking-widest text-mute">
                            {t('projects.noRepo')}
                        </span>
                    )}
                    <RiGithubFill
                        size={18}
                        className={`text-mute ${
                            hasRepo
                                ? 'transition-colors duration-300 group-hover:text-[var(--accent)]'
                                : 'opacity-40'
                        }`}
                    />
                </div>
            </div>
        </Wrapper>
    );
};

interface ProjectsSectionProps {
    isDarkMode: boolean;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({isDarkMode}) => {
    const {t} = useTranslation();

    return (
        <section id="projects" className="h-rule bg-soft px-4 py-28 sm:px-6 sm:py-36 md:px-8">
            <div className="mx-auto max-w-6xl">
                <SectionTitle
                    index={3}
                    label={t('projects.eyebrow')}
                    title={t('projects.title')}
                    extra={
                        <span className="font-mono text-sm text-mute">
                            {String(projects.length).padStart(2, '0')}
                        </span>
                    }
                />

                <div className="mt-14 grid gap-px border border-line bg-[var(--line)] md:grid-cols-2">
                    {projects.map((project, index) => (
                        <Reveal key={project.id} delay={index * 0.08} className="h-full">
                            <ProjectCard project={project} isDarkMode={isDarkMode}/>
                        </Reveal>
                    ))}
                    {/* 奇数张卡片时补一个同色空格，避免右下露出网格底色 */}
                    {projects.length % 2 === 1 && (
                        <div className="hidden bg-[var(--paper)] md:block" aria-hidden="true"/>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
