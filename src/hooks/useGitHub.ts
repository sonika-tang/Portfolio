import { useEffect, useState } from "react";
import { site } from "@/data/site";

export interface GitHubProfile {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  name: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  homepage: string | null;
  pushed_at: string;
  fork: boolean;
}

interface GitHubState {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: boolean;
}

const CACHE_KEY = "gh-cache-v1";
const CACHE_TTL = 1000 * 60 * 30; // 30 min

export function useGitHub(): GitHubState {
  const [state, setState] = useState<GitHubState>({
    profile: null,
    repos: [],
    loading: true,
    error: false,
  });

  useEffect(() => {
    let active = true;

    // Try cache first
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.t < CACHE_TTL) {
          setState({ profile: parsed.profile, repos: parsed.repos, loading: false, error: false });
          return;
        }
      }
    } catch {
      /* ignore */
    }

    async function load() {
      try {
        const [pRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${site.githubUser}`),
          fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100&sort=pushed`),
        ]);
        if (!pRes.ok || !rRes.ok) throw new Error("gh failed");
        const profile: GitHubProfile = await pRes.json();
        const repos: GitHubRepo[] = await rRes.json();
        if (!active) return;
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), profile, repos }));
        } catch {
          /* ignore quota */
        }
        setState({ profile, repos, loading: false, error: false });
      } catch {
        if (active) setState((s) => ({ ...s, loading: false, error: true }));
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return state;
}

export function summarizeLanguages(repos: GitHubRepo[]) {
  const counts = new Map<string, number>();
  for (const r of repos) {
    if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) }));
}
