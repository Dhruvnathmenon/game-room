import { useSyncExternalStore } from 'react';
import { supabase } from './transport';
import type { Profile } from '../games/psych/types';

export interface Stats {
  games: number;
  wins: number;
  fooled: number;
}

export const AVATARS = ['😎', '🦊', '🐸', '🐙', '🦄', '🐼', '🐯', '🦖', '👾', '🤖', '🧙', '🥷', '🍕', '🌵', '🔥', '🚀'];
export const COLORS = ['#ff6b6b', '#ffb627', '#4cc38a', '#38b6ff', '#8b7bff', '#ff7ac8', '#2dd4bf', '#f97316'];

const KEY = 'gr.profile';
const STATS = 'gr.stats';
const listeners = new Set<() => void>();
let cache: Profile | null | undefined;

function read(): Profile | null {
  if (cache !== undefined) return cache;
  // ?guest=Name makes a throwaway per-tab profile, handy for testing with several tabs on one device.
  const guest = new URLSearchParams(location.search).get('guest');
  if (guest) {
    cache = {
      id: crypto.randomUUID(),
      name: guest.slice(0, 14),
      avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
    return cache;
  }
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? 'null');
  } catch {
    cache = null;
  }
  return cache ?? null;
}

export function saveProfile(p: Omit<Profile, 'id'> & { id?: string }) {
  const full: Profile = { ...p, id: p.id ?? read()?.id ?? crypto.randomUUID() };
  cache = full;
  try {
    localStorage.setItem(KEY, JSON.stringify(full));
  } catch {
    /* private mode: profile lives for this tab only */
  }
  listeners.forEach((l) => l());
  void supabase()?.from('profiles').upsert({ id: full.id, name: full.name, avatar: full.avatar, color: full.color });
  return full;
}

export function useProfile(): Profile | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    read
  );
}

export function getStats(): Stats {
  try {
    return { games: 0, wins: 0, fooled: 0, ...JSON.parse(localStorage.getItem(STATS) ?? '{}') };
  } catch {
    return { games: 0, wins: 0, fooled: 0 };
  }
}

export function recordGame(won: boolean, fooled: number) {
  const s = getStats();
  const next = { games: s.games + 1, wins: s.wins + (won ? 1 : 0), fooled: s.fooled + fooled };
  try {
    localStorage.setItem(STATS, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  const id = read()?.id;
  if (id) void supabase()?.from('profiles').update({ games: next.games, wins: next.wins, fooled: next.fooled }).eq('id', id);
}
