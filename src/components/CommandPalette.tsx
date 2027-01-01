import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowUpRight,
  Sun,
  Moon,
  Copy,
  Check,
  Download,
  Terminal,
  FolderGit2,
  Compass,
  Languages,
  X,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, Project } from '../data/portfolioData';
import { Language } from '../data/i18n';

interface CommandItem {
  id: string;
  group: 'Navigasi' | 'Proyek' | 'Aksi Cepat';
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  language: Language;
  onToggleLanguage: () => void;
  onOpenProject: (project: Project) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  theme,
  onToggleTheme,
  language,
  onToggleLanguage,
  onOpenProject,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setQuery('');
      setActiveIndex(0);
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Safari fallback for closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const jumpTo = (selector: string) => {
    onClose();
    setTimeout(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const commands = useMemo<CommandItem[]>(() => {
    const isEn = language === 'en';
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Navigasi',
        label: isEn ? 'Go to Home' : 'Ke Beranda',
        hint: '#beranda',
        keywords: 'home beranda hero top',
        icon: <Compass size={15} />,
        action: () => jumpTo('#beranda'),
      },
      {
        id: 'nav-about',
        group: 'Navigasi',
        label: isEn ? 'Go to About & Terminal' : 'Ke Tentang & Terminal',
        hint: '#tentang',
        keywords: 'about tentang bio terminal shell stack github',
        icon: <Terminal size={15} />,
        action: () => jumpTo('#tentang'),
      },
      {
        id: 'nav-projects',
        group: 'Navigasi',
        label: isEn ? 'Go to Projects & Open Source' : 'Ke Proyek & Open Source',
        hint: '#proyek',
        keywords: 'projects proyek karya open source portfolio',
        icon: <FolderGit2 size={15} />,
        action: () => jumpTo('#proyek'),
      },
      {
        id: 'nav-exp',
        group: 'Navigasi',
        label: isEn ? 'Go to Experience & Education' : 'Ke Pengalaman & Pendidikan',
        hint: '#pengalaman',
        keywords: 'experience pengalaman kerja karier sjp bangkit uad',
        icon: <Compass size={15} />,
        action: () => jumpTo('#pengalaman'),
      },
      {
        id: 'nav-contact',
        group: 'Navigasi',
        label: isEn ? 'Go to Contact' : 'Ke Kontak',
        hint: '#kontak',
        keywords: 'contact kontak email whatsapp hire',
        icon: <Compass size={15} />,
        action: () => jumpTo('#kontak'),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Proyek',
      label: p.title,
      hint: p.category,
      keywords: `${p.title} ${p.subtitle} ${p.category} ${p.tech.join(' ')}`.toLowerCase(),
      icon: <FolderGit2 size={15} className="text-[#5B6CFF]" />,
      action: () => {
        onClose();
        setTimeout(() => onOpenProject(p), 50);
      },
    }));

    const quickItems: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'Aksi Cepat',
        label:
          theme === 'dark'
            ? isEn
              ? 'Switch to Light Mode'
              : 'Ganti ke Mode Terang'
            : isEn
              ? 'Switch to Dark Mode'
              : 'Ganti ke Mode Gelap',
        hint: theme === 'dark' ? 'Light' : 'Dark',
        keywords: 'theme tema dark light mode gelap terang',
        icon: theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'Aksi Cepat',
        label:
          language === 'id' ? 'Switch Language to English (EN)' : 'Ganti Bahasa ke Indonesia (ID)',
        hint: language === 'id' ? 'ID → EN' : 'EN → ID',
        keywords: 'language bahasa english indonesia id en translate',
        icon: <Languages size={15} />,
        action: () => {
          onToggleLanguage();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Aksi Cepat',
        label: isEn ? `Copy Email (${PERSONAL_INFO.email})` : `Salin Email (${PERSONAL_INFO.email})`,
        hint: copied ? 'Copied!' : 'Clipboard',
        keywords: 'copy email salin mail contact',
        icon: copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />,
        action: () => {
          navigator.clipboard?.writeText(PERSONAL_INFO.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 600);
        },
      },
      {
        id: 'act-cv',
        group: 'Aksi Cepat',
        label: isEn ? 'Download Resume / CV (PDF)' : 'Unduh Resume / CV (PDF)',
        hint: 'PDF',
        keywords: 'cv resume pdf download unduh',
        icon: <Download size={15} />,
        action: () => {
          window.open(PERSONAL_INFO.resumePath, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Aksi Cepat',
        label: 'Open GitHub (@Indra-Setya)',
        hint: 'github.com',
        keywords: 'github repos open source profile',
        icon: <ArrowUpRight size={15} />,
        action: () => {
          window.open(PERSONAL_INFO.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Aksi Cepat',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com',
        keywords: 'linkedin career profile',
        icon: <ArrowUpRight size={15} />,
        action: () => {
          window.open(PERSONAL_INFO.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...quickItems, ...navItems, ...projectItems];
  }, [language, theme, copied, onToggleTheme, onToggleLanguage, onClose, onOpenProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[calc(100%-2rem)] max-w-xl p-0 bg-white dark:bg-[#11141C] text-zinc-900 dark:text-zinc-100 rounded-2xl border border-black/10 dark:border-white/15 shadow-2xl overflow-hidden m-auto"
    >
      <h1 id={titleId} className="sr-only">
        {language === 'en' ? 'Command Palette' : 'Palet Perintah'}
      </h1>

      <div onKeyDown={handleKeyDown}>
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-black/[0.08] dark:border-white/[0.08]">
          <Search size={17} className="text-[#5B6CFF] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'en'
                ? 'Type a command or search projects (e.g. laravel, docker, theme)...'
                : 'Ketik perintah atau cari proyek (mis. laravel, docker, tema)...'
            }
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none font-sans"
          />
          <form method="dialog">
            <button
              type="submit"
              aria-label="Tutup palet perintah"
              className="p-1 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <X size={16} />
            </button>
          </form>
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs font-mono text-zinc-400">
              {language === 'en' ? 'No matching commands found.' : 'Tidak ada perintah yang cocok.'}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#5B6CFF]/12 text-zinc-900 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-zinc-500 dark:text-zinc-400 shrink-0">{item.icon}</span>
                    <span className="text-sm font-medium truncate">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.hint && (
                      <span className="px-2 py-0.5 rounded bg-black/[0.05] dark:bg-white/[0.07] font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                        {item.hint}
                      </span>
                    )}
                    <span className="font-mono text-[10px] uppercase text-zinc-400 hidden sm:inline">
                      {item.group}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>↑↓ Navigate &bull; Enter Open</span>
          <span>ESC Close</span>
        </div>
      </div>
    </dialog>
  );
};
