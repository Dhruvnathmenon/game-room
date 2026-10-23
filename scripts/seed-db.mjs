// Loads the bundled decks (src/data/seed.json) into Supabase.
// Usage: SUPABASE_URL=... SUPABASE_KEY=... node scripts/seed-db.mjs
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const key = process.env.SUPABASE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;
if (!url || !key) throw new Error('Set SUPABASE_URL and SUPABASE_KEY');

const sb = createClient(url, key);
const seed = JSON.parse(readFileSync(new URL('../src/data/seed.json', import.meta.url), 'utf8'));

let sort = 0;
for (const d of seed.decks) {
  const { error } = await sb
    .from('decks')
    .upsert({ id: d.id, name: d.name, blurb: d.blurb, color: d.color, emoji: d.emoji, sort: sort++ });
  if (error) throw error;
  const rows = d.questions.map((q) => ({ deck_id: d.id, prompt: q.prompt, answer: q.answer, source: 'seed' }));
  const { error: qe } = await sb.from('questions').upsert(rows, { onConflict: 'deck_id,prompt', ignoreDuplicates: true });
  if (qe) throw qe;
  console.log(`${d.name}: ${rows.length} questions`);
}
