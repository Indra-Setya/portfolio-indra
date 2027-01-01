import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { GenerativeThumbnail } from './GenerativeThumbnail';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  language?: 'id' | 'en';
}

const CATEGORIES = ['Semua', 'Open Source', 'Backend', 'Full Stack', 'AI', 'Mobile'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export const ProjectsSection: React.FC<ProjectsProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Semua');
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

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

  const visibleProjects =
    selectedCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="proyek" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-[1480px] mx-auto">
      <div className="relative rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-white dark:bg-[#11141C] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl p-6 sm:p-12 lg:p-16 space-y-12 overflow-hidden">
        {/* Top Header Row with Rotating Circular Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-black/[0.08] dark:border-white/[0.08] pb-10">
          <div className="max-w-xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5B6CFF] font-semibold block">
              PORTFOLIO // KARYA &amp; OPEN SOURCE
            </span>
            <p className="font-sans text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white leading-snug">
              Membangun aplikasi web operasional, backend API yang bersih, serta utilitas open-source yang teruji dan siap digunakan.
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

        {/* Section Title & Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 font-semibold">
              SELECTED WORKS ({visibleProjects.length.toString().padStart(2, '0')})
            </h3>
            <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 hidden sm:inline">
              &bull; Klik baris untuk detail studi kasus
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EEF0F4] dark:bg-black/40 border border-black/[0.06] dark:border-white/[0.08] rounded-full font-mono text-xs">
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
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Rows with Dashed Lines */}
        <div className="relative space-y-0">
          {visibleProjects.map((project: Project, index: number) => (
            <button
              key={project.id}
              type="button"
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => setActiveModalProject(project)}
              className="w-full text-left group relative border-t border-dashed border-black/15 dark:border-white/15 py-7 sm:py-9 transition-colors cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B6CFF] rounded-lg"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-mono text-xs sm:text-sm text-zinc-400 dark:text-zinc-500 font-medium">
                  {(index + 1).toString().padStart(2, '0')}.
                </span>

                <h4 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-zinc-900 dark:text-white group-hover:text-[#5B6CFF] group-hover:translate-x-2 transition-all duration-300">
                  {project.title}
                </h4>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 pl-8 md:pl-0">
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
          ))}

          <div className="border-b border-dashed border-black/15 dark:border-white/15" />
        </div>

        {/* Interactive Floating Preview (Follows Cursor) */}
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

      {/* Native Accessible Case Study Dialog */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
