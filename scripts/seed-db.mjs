// Loads the bundled decks (src/data/seed.json) into Supabase.
// Usage: SUPABASE_URL=... SUPABASE_KEY=... node scripts/seed-db.mjs
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

let url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
let key = process.env.SUPABASE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;

if (!url || !key) {
  try {
    const lines = readFileSync(new URL('../.env.local', import.meta.url), 'utf8').split('\n');
    for (const l of lines) {
      const [k, ...v] = l.trim().split('=');
      if (k === 'VITE_SUPABASE_URL' && !url) url = v.join('=');
      if (k === 'VITE_SUPABASE_ANON_KEY' && !key) key = v.join('=');
    }
  } catch {
    /* ignore */
  }
}

if (!url || !key) throw new Error('Set SUPABASE_URL and SUPABASE_KEY');

const sb = createClient(url, key);
const seed = JSON.parse(readFileSync(new URL('../src/data/seed.json', import.meta.url), 'utf8'));

let sort = 0;
for (const d of seed.decks) {
  const { data: existing } = await sb.from('decks').select('id').eq('id', d.id).maybeSingle();
  if (!existing) {
    const { error } = await sb
      .from('decks')
      .insert({ id: d.id, name: d.name, blurb: d.blurb, color: d.color, emoji: d.emoji, sort: sort++ });
    if (error) console.warn(`Could not insert deck ${d.id}:`, error.message);
  } else {
    sort++;
  }

  // Insert questions in batches of 50 to avoid request limits
  const allRows = d.questions.map((q) => ({ deck_id: d.id, prompt: q.prompt, answer: q.answer, source: 'seed' }));
  let inserted = 0;
  for (let i = 0; i < allRows.length; i += 50) {
    const chunk = allRows.slice(i, i + 50);
    const { error: qe } = await sb.from('questions').upsert(chunk, { onConflict: 'deck_id,prompt', ignoreDuplicates: true });
    if (qe) {
      console.warn(`Questions batch warning for ${d.id}:`, qe.message);
    } else {
      inserted += chunk.length;
    }
  }
  console.log(`${d.name}: seeded ${inserted} questions`);
}
