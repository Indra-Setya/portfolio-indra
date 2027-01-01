import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { About } from './components/About';
import { ProjectsSection } from './components/Projects';
import { ExperienceSection } from './components/Experience';
import { CertificationsSection } from './components/Certifications';
import { ContactSection } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ProjectModal } from './components/ProjectModal';
import { Project } from './data/portfolioData';
import { Language } from './data/i18n';
import { useGitHubStats } from './hooks/useGitHubStats';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio_lang');
    return saved === 'en' ? 'en' : 'id';
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const githubStats = useGitHubStats();

  // Initialize Theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('portfolio_lang', language);
  }, [language]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const changeThemeDOM = () => {
      setTheme(nextTheme);
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    };

    if ('startViewTransition' in document) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(
        changeThemeDOM
      );
    } else {
      changeThemeDOM();
    }
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  // Lenis Smooth Scrolling (properly cancels rAF on cleanup & respects reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / totalScroll)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* GPU-composited Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-transparent z-[100] pointer-events-none">
        <div
          className="h-full w-full origin-left bg-[#5B6CFF] shadow-[0_0_8px_rgba(91,108,255,0.6)]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <CustomCursor />

      <div className="relative min-h-screen flex flex-col font-sans bg-[#FAFAF9] dark:bg-[#08090D] text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-300">
        <Navbar
          currentTheme={theme}
          onToggleTheme={toggleTheme}
          language={language}
          onToggleLanguage={toggleLanguage}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />

        <main className="flex-1 space-y-4 sm:space-y-8">
          <Hero language={language} onOpenCommandPalette={() => setCommandOpen(true)} />
          <MarqueeRibbon />
          <About language={language} githubStats={githubStats} />
          <ProjectsSection
            language={language}
            githubStats={githubStats}
            onSelectProject={setActiveProject}
          />
          <ExperienceSection language={language} />
          <CertificationsSection language={language} />
          <ContactSection language={language} />
        </main>

        <Footer />
      </div>

      {/* Global Native Dialogs */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        language={language}
        onToggleLanguage={toggleLanguage}
        onOpenProject={setActiveProject}
      />
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        language={language}
      />
    </>
  );
};

export default App;
