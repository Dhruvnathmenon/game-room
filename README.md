# Game Room

Our own free, mobile-first party game hub. Game #1: **Get Psyched** (write fake answers, vote for the real one).

```bash
npm install
npm run dev
```

It runs with no backend (same-browser tabs). To play online with friends, set up Supabase and Netlify:

1. Create a free Supabase project. In the SQL editor run `supabase/schema.sql`.
2. Copy `.env.example` to `.env.local` and fill in the project URL and anon key.
3. `npm run seed` then `npm run import:trivia` to fill the question library.
4. Push to GitHub, create a Netlify site from the repo, add the same two env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`). Netlify reads `netlify.toml` for the rest.

Working with AI agents (Claude Code, Antigravity): read `AGENTS.md` and `docs/ROADMAP.md`.
