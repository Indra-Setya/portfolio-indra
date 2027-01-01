import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

export const MarqueeRibbon: React.FC = () => {
  const [paused, setPaused] = useState(false);

  const items = [
    'LARAVEL & PHP',
    'NODE.JS & TYPESCRIPT',
    'PYTHON CLI & AUTOMATION',
    'POSTGRESQL & MYSQL',
    'DOCKER & LINUX',
    'RESTFUL API',
    'OPEN-SOURCE TOOLS',
    'GOOGLE CLOUD (BANGKIT)',
  ];

  return (
    <div className="relative w-full overflow-hidden py-4 sm:py-6 border-y border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAF9] dark:bg-[#0E1118] select-none my-6 sm:my-10">
      <div
        className={`animate-marquee-left flex items-center space-x-6 sm:space-x-8 font-display text-2xl sm:text-4xl lg:text-5xl tracking-wide uppercase text-zinc-900/80 dark:text-white/80 whitespace-nowrap ${
          paused ? 'marquee-paused' : ''
        }`}
      >
        {[...items, ...items, ...items].map((text, idx) => (
          <React.Fragment key={idx}>
            <span className="hover:text-[#5B6CFF] transition-colors">{text}</span>
            <span className="text-[#5B6CFF] text-xl sm:text-2xl font-sans">&bull;</span>
          </React.Fragment>
        ))}
      </div>

      {/* Accessible Pause/Play control for continuous marquee motion */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play tech stack marquee' : 'Pause tech stack marquee'}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 dark:bg-[#11141C]/90 backdrop-blur-md border border-black/10 dark:border-white/15 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:border-[#5B6CFF] hover:text-[#5B6CFF] transition-colors shadow-sm"
      >
        {paused ? <Play size={12} /> : <Pause size={12} />}
      </button>
    </div>
  );
};
