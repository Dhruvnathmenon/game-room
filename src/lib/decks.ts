import { useEffect, useState } from 'react';
import seed from '../data/seed.json';
import { supabase } from './transport';
import type { DeckInfo, Question } from '../games/psych/types';

const CACHE = 'gr.decks.v1';

const seedDecks: DeckInfo[] = seed.decks.map(({ id, name, blurb, color, emoji }) => ({ id, name, blurb, color, emoji }));

function cached(): DeckInfo[] {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE) ?? 'null');
    if (Array.isArray(c) && c.length) return c;
  } catch {
    /* fall through */
  }
  return seedDecks;
}

/** Returns decks instantly from cache/seed, then swaps in the live list from the database. */
export function useDecks(): DeckInfo[] {
  const [decks, setDecks] = useState<DeckInfo[]>(cached);
  useEffect(() => {
    const sb = supabase();
    if (!sb) return;
    let alive = true;
    void sb
      .from('decks')
      .select('id,name,blurb,color,emoji')
      .order('sort')
      .then(({ data }) => {
        if (!alive || !data?.length) return;
        setDecks(data as DeckInfo[]);
        try {
          localStorage.setItem(CACHE, JSON.stringify(data));
        } catch {
          /* ignore */
        }
      });
    return () => {
      alive = false;
    };
  }, []);
  return decks;
}

const pick = <T,>(arr: T[], n: number) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);

export async function fetchQuestions(deckId: string, n: number): Promise<Question[]> {
  const sb = supabase();
  if (sb) {
    const { data } = await sb.rpc('random_questions', { p_deck: deckId, p_n: n });
    if (data?.length)
      return (data as { id: string; prompt: string; answer: string; category: string | null }[]).map((q) => ({
        id: q.id,
        prompt: q.prompt,
        answer: q.answer,
        category: q.category ?? undefined
      }));
  }
  const deck = seed.decks.find((d) => d.id === deckId) ?? seed.decks[0];
  return pick(deck.questions, n).map((q, i) => ({ id: `${deck.id}-${i}`, ...q }));
}
