// Imports free trivia from Open Trivia DB (https://opentdb.com) into a "Trivia Mix" deck.
// Each multiple-choice question becomes: prompt = question, answer = the correct option.
// Usage: SUPABASE_URL=... SUPABASE_KEY=... node scripts/import-opentdb.mjs [pages]
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const key = process.env.SUPABASE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;
if (!url || !key) throw new Error('Set SUPABASE_URL and SUPABASE_KEY');
const pages = Number(process.argv[2] ?? 40); // 50 questions per page

const sb = createClient(url, key);
const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&eacute;/g, 'é')
    .replace(/&ouml;/g, 'ö')
    .replace(/&uuml;/g, 'ü')
    .replace(/&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&hellip;/g, '...')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

await sb.from('decks').upsert({
  id: 'trivia-mix',
  name: 'Trivia Mix',
  blurb: 'Thousands of real trivia questions. Guess the lie, find the truth.',
  color: '#8b5cf6',
  emoji: '🧠',
  sort: 50
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const token = (await (await fetch('https://opentdb.com/api_token.php?command=request')).json()).token;
let total = 0;
for (let i = 0; i < pages; i++) {
  const res = await (await fetch(`https://opentdb.com/api.php?amount=50&type=multiple&token=${token}`)).json();
  if (res.response_code === 4) break; // token exhausted: every question already fetched
  if (res.response_code !== 0) {
    await sleep(6000);
    continue;
  }
  const rows = res.results
    .filter((q) => q.question.length < 160 && q.correct_answer.length < 60)
    .map((q) => ({
      deck_id: 'trivia-mix',
      prompt: decode(q.question),
      answer: decode(q.correct_answer),
      category: decode(q.category),
      source: 'opentdb'
    }));
  const { error } = await sb.from('questions').upsert(rows, { onConflict: 'deck_id,prompt', ignoreDuplicates: true });
  if (error) throw error;
  total += rows.length;
  console.log(`page ${i + 1}: +${rows.length} (total ${total})`);
  await sleep(5500); // API allows one request per 5 seconds
}
console.log('done');
