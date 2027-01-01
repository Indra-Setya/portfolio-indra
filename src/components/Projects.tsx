import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import { ArrowUpRight, Search, Star, Tag } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { Language, UI_COPY } from '../data/i18n';
import { GitHubLiveState } from '../hooks/useGitHubStats';
import { GenerativeThumbnail } from './GenerativeThumbnail';

interface ProjectsProps {
  language?: Language;
  githubStats: GitHubLiveState;
  onSelectProject: (project: Project) => void;
}

const CATEGORIES = ['Semua', 'Open Source', 'Backend', 'Full Stack', 'AI', 'Mobile'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

function repoKeyFromUrl(url: string): string {
  const parts = url.replace(/\/+$/, '').split('/');
  return (parts[parts.length - 1] || '').toLowerCase();
}

export const ProjectsSection: React.FC<ProjectsProps> = ({
  language = 'id',
  githubStats,
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const t = UI_COPY[language].projects;

  const springX = useSpring(0, { stiffness: 220, damping: 22 });
  const springY = useSpring(0, { stiffness: 220, damping: 22 });

  useEffect(() => {
    const onWindowMove = (e: MouseEvent) => {
      springX.set(e.clientX + 30);
      springY.set(e.clientY - 80);
    };
    window.addEventListener('mousemove', onWindowMove);
    return () => window.removeEventListener('mousemove', onWindowMove);
  }, [springX, springY]);

  const visibleProjects = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = selectedCategory === 'Semua' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tech.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchTerm]);

  return (
    <section id="proyek" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-[1480px] mx-auto">
      <div className="relative rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-white dark:bg-[#11141C] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl p-6 sm:p-12 lg:p-16 space-y-10 overflow-hidden">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-black/[0.08] dark:border-white/[0.08] pb-10">
          <div className="max-w-xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5B6CFF] font-semibold block">
              {t.eyebrow}
            </span>
            <p className="font-sans text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white leading-snug">
              {t.heading}
            </p>
          </div>

          <div className="self-end md:self-auto shrink-0">
            <a
              href="#kontak"
              className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center group hover:scale-110 hover:border-[#5B6CFF] transition-all duration-300 shadow-sm"
              aria-label="Diskusikan Proyek"
            >
              <div className="absolute inset-0 animate-spin-slow pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    id="circlePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text className="font-mono text-[9.5px] uppercase tracking-[0.24em] fill-zinc-600 dark:fill-zinc-300 font-semibold">
                    <textPath href="#circlePath" startOffset="0%">
                      &bull; DISCUSS PROJECT &bull; GET IN TOUCH &bull;
                    </textPath>
                  </text>
                </svg>
              </div>

              <div className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center group-hover:bg-[#5B6CFF] group-hover:text-white transition-colors">
                <ArrowUpRight size={18} />
              </div>
            </a>
          </div>
        </div>

        {/* Search + Filter Controls */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 font-semibold">
                {t.selected} ({visibleProjects.length.toString().padStart(2, '0')})
              </h3>
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 hidden sm:inline">
                {t.clickHint}
              </span>
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-[#EEF0F4] dark:bg-black/40 border border-black/[0.08] dark:border-white/[0.1] text-xs font-mono text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 focus:outline-none focus:border-[#5B6CFF] transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EEF0F4] dark:bg-black/40 border border-black/[0.06] dark:border-white/[0.08] rounded-full font-mono text-xs w-fit">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {cat === 'Semua' ? t.all : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Rows */}
        <div className="relative space-y-0">
          {visibleProjects.length === 0 ? (
            <div className="py-16 text-center font-mono text-xs text-zinc-500 border-t border-dashed border-black/15 dark:border-white/15">
              {t.empty}
            </div>
          ) : (
            visibleProjects.map((project: Project, index: number) => {
              const liveMeta = githubStats.repoMap[repoKeyFromUrl(project.github)];
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left group relative border-t border-dashed border-black/15 dark:border-white/15 py-7 sm:py-9 transition-colors cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B6CFF] rounded-lg"
                >
                  <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono text-xs sm:text-sm text-zinc-400 dark:text-zinc-500 font-medium shrink-0">
                      {(index + 1).toString().padStart(2, '0')}.
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-zinc-900 dark:text-white group-hover:text-[#5B6CFF] group-hover:translate-x-2 transition-all duration-300">
                          {project.title}
                        </h4>
                        {project.category === 'Open Source' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono text-[10px] font-semibold">
                            <Tag size={10} />
                            <span>v1.0.0</span>
                          </span>
                        )}
                        {liveMeta && liveMeta.stars > 0 && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono text-[10px] font-semibold">
                            <Star size={10} />
                            <span>{liveMeta.stars}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 pl-8 md:pl-0 shrink-0">
                    <div className="text-left md:text-right">
                      <span className="font-sans text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-300 block">
                        {project.role}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                        {project.category} &bull; {project.tech[0]}, {project.tech[1]}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-[#5B6CFF] group-hover:border-[#5B6CFF] transition-all shrink-0">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </button>
              );
            })
          )}

          <div className="border-b border-dashed border-black/15 dark:border-white/15" />
        </div>

        {/* Floating Preview */}
        <AnimatePresence>
          {hoveredProject && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
              exit={{ opacity: 0, scale: 0.85, rotate: -2 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              style={{
                x: springX,
                y: springY,
              }}
              className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block w-[360px] h-[220px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 bg-zinc-900"
            >
              {hoveredProject.image ? (
                <img
                  src={hoveredProject.image}
                  alt={hoveredProject.title}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <GenerativeThumbnail type={hoveredProject.id} />
              )}
              <div className="absolute bottom-3 left-3 right-3 p-2 rounded-lg bg-black/75 backdrop-blur-md text-white font-mono text-[10px] flex items-center justify-between border border-white/10">
                <span className="truncate pr-2">{hoveredProject.subtitle}</span>
                <span className="text-[#5B6CFF] font-bold shrink-0">DETAIL &bull; KLIK</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
