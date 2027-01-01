import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export interface LiveRepoMeta {
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
}

export interface GitHubLiveState {
  publicRepos: number;
  followers: number;
  totalStars: number;
  repoMap: Record<string, LiveRepoMeta>;
  isLive: boolean;
}

const CACHE_KEY = 'indra_gh_live_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

const DEFAULT_STATE: GitHubLiveState = {
  publicRepos: PERSONAL_INFO.publicRepos,
  followers: 12,
  totalStars: 0,
  repoMap: {},
  isLive: false,
};

export function useGitHubStats(): GitHubLiveState {
  const [state, setState] = useState<GitHubLiveState>(() => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; data: GitHubLiveState };
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          return parsed.data;
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchLive() {
      try {
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { ts: number; data: GitHubLiveState };
          if (Date.now() - parsed.ts < CACHE_TTL_MS) return;
        }
      } catch {
        // continue
      }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/Indra-Setya'),
          fetch('https://api.github.com/users/Indra-Setya/repos?per_page=100&sort=updated'),
        ]);
        if (!userRes.ok || !reposRes.ok) return;

        const user = await userRes.json();
        const repos = await reposRes.json();
        if (cancelled || !Array.isArray(repos)) return;

        const repoMap: Record<string, LiveRepoMeta> = {};
        let totalStars = 0;
        for (const r of repos) {
          const stars = Number(r.stargazers_count || 0);
          totalStars += stars;
          if (typeof r.name === 'string') {
            repoMap[r.name.toLowerCase()] = {
              stars,
              forks: Number(r.forks_count || 0),
              language: r.language || null,
              updatedAt: r.pushed_at || r.updated_at || '',
            };
          }
        }

        const nextData: GitHubLiveState = {
          publicRepos: Number(user.public_repos || PERSONAL_INFO.publicRepos),
          followers: Number(user.followers || 12),
          totalStars,
          repoMap,
          isLive: true,
        };

        setState(nextData);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: nextData }));
        } catch {
          // ignore quota error
        }
      } catch {
        // keep verified fallback silently
      }
    }

    fetchLive();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
