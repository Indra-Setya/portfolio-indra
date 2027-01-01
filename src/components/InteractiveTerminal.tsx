import React, { useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { Language } from '../data/i18n';

interface TerminalLine {
  cmd?: string;
  output: React.ReactNode;
}

interface InteractiveTerminalProps {
  language: Language;
  publicRepos: number;
}

const QUICK_COMMANDS = ['whoami', 'neofetch', 'oss', 'skills', 'contact'] as const;

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  language,
  publicRepos,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      output: (
        <span className="text-zinc-400">
          {language === 'en'
            ? 'Welcome to indra@pop-os. Type "help" or click a command chip below.'
            : 'Selamat datang di indra@pop-os. Ketik "help" atau klik chip perintah di bawah.'}
        </span>
      ),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let output: React.ReactNode;
    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-0.5 text-zinc-300">
            <div><span className="text-[#5B6CFF]">whoami</span>   — Ringkasan profil &amp; peran saat ini</div>
            <div><span className="text-[#5B6CFF]">neofetch</span> — Info environment &amp; tech stack</div>
            <div><span className="text-[#5B6CFF]">oss</span>      — Daftar proyek open-source v1.0.0</div>
            <div><span className="text-[#5B6CFF]">skills</span>   — Stack backend, frontend &amp; DevOps</div>
            <div><span className="text-[#5B6CFF]">contact</span>  — Tautan GitHub, LinkedIn &amp; email</div>
            <div><span className="text-[#5B6CFF]">clear</span>    — Bersihkan layar terminal</div>
          </div>
        );
        break;
      case 'whoami':
        output = (
          <div className="text-emerald-400">
            {PERSONAL_INFO.name} — {PERSONAL_INFO.status} (S.Kom UAD, IPK {PERSONAL_INFO.ipk})
          </div>
        );
        break;
      case 'neofetch':
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-zinc-300">
            <div><span className="text-[#5B6CFF]">Host:</span> indra@pop-os (COSMIC)</div>
            <div><span className="text-[#5B6CFF]">Role:</span> IT Programmer</div>
            <div><span className="text-[#5B6CFF]">Backend:</span> Laravel, Node.js, Python</div>
            <div><span className="text-[#5B6CFF]">Database:</span> PostgreSQL, MySQL</div>
            <div><span className="text-[#5B6CFF]">Ops:</span> Docker, Linux, GitHub Actions</div>
            <div><span className="text-[#5B6CFF]">GitHub:</span> {publicRepos} public repos ({PERSONAL_INFO.contributions} contrib/2026)</div>
          </div>
        );
        break;
      case 'oss': {
        const ossProjects = PROJECTS.filter((p) => p.category === 'Open Source');
        output = (
          <div className="space-y-1">
            {ossProjects.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-2">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  {p.title}
                </a>
                <span className="text-zinc-500 text-[11px] truncate">{p.tech.slice(0, 2).join(' • ')}</span>
              </div>
            ))}
          </div>
        );
        break;
      }
      case 'skills':
        output = (
          <div className="space-y-0.5 text-zinc-300">
            <div><span className="text-amber-400">Primary :</span> PHP/Laravel, Node.js/TS, Python, PostgreSQL, MySQL, Docker, Linux</div>
            <div><span className="text-amber-400">Frontend:</span> Vue 3, Inertia.js, React, Next.js, Tailwind CSS</div>
            <div><span className="text-amber-400">Cloud/AI:</span> GCP (Bangkit), GitHub Actions, OpenCV (YuNet/SFace), IndoBERT</div>
          </div>
        );
        break;
      case 'contact':
        output = (
          <div className="space-y-0.5">
            <div>Email   : <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#5B6CFF] hover:underline">{PERSONAL_INFO.email}</a></div>
            <div>GitHub  : <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#5B6CFF] hover:underline">github.com/Indra-Setya</a></div>
            <div>LinkedIn: <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-[#5B6CFF] hover:underline">in/indra-setya-ari-irawan</a></div>
          </div>
        );
        break;
      default:
        output = (
          <span className="text-rose-400">
            zsh: command not found: {cmd}. Type &quot;help&quot; to see available commands.
          </span>
        );
    }

    setHistory((prev) => [...prev.slice(-10), { cmd: raw.trim(), output }]);
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0A0C12] shadow-xl">
      <div className="px-4 py-2.5 bg-white/[0.04] border-b border-white/[0.08] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-emerald-400" />
          <span className="font-mono text-xs text-zinc-300 font-medium">indra@pop-os:~</span>
        </div>
        <div className="flex items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="px-2 py-0.5 rounded bg-white/[0.06] hover:bg-[#5B6CFF]/30 text-[10px] font-mono text-zinc-300 hover:text-white transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scrollRef}
        className="p-4 font-mono text-xs leading-relaxed text-zinc-300 space-y-2.5 h-52 overflow-y-auto"
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            {item.cmd && (
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">❯</span>
                <span className="text-white">{item.cmd}</span>
              </div>
            )}
            <div className="pl-4">{item.output}</div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="px-4 py-2.5 border-t border-white/[0.08] bg-white/[0.02] flex items-center gap-2 font-mono text-xs"
      >
        <span className="text-emerald-400 font-bold">❯</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik: help, neofetch, oss, skills, contact..."
          aria-label="Interactive portfolio terminal input"
          className="w-full bg-transparent text-white placeholder:text-zinc-500 focus:outline-none"
        />
      </form>
    </div>
  );
};
