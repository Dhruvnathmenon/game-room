# Game Room: instructions for AI agents (Claude Code, Antigravity, Codex, anyone)

This file is the single source of truth. `CLAUDE.md` and `GEMINI.md` just point here.

## What this is
A personal, free, mobile-first PWA hub of multiplayer party games for a friend group.
Game #1 is **Get Psyched** (our own take on the fake-answer trivia party game). More games come later.
No player cap in code. Everything must stay free-tier and feel instant.

## Stack
- Vite + React 18 + TypeScript (strict), React Router, plain CSS (`src/styles.css`)
- Realtime: Supabase Realtime **Broadcast + Presence** (no DB writes during play)
- Durable data (profiles, decks, questions): Supabase Postgres, schema in `supabase/schema.sql`
- Hosting: Netlify (auto-deploys from `main`), PWA via `vite-plugin-pwa`

## Commands
- `npm run dev` start locally. Works with no backend: it falls back to a same-browser BroadcastChannel transport.
- `npm run build` typecheck + production build. **Must pass before you commit.**
- `npm run seed` load bundled decks into Supabase. `npm run import:trivia` import Open Trivia DB questions.
- Test multiplayer on one machine by opening tabs with `?guest=Name`, e.g. `/psych/room/ABCD?guest=Ann`.

## Architecture rules (do not break)
1. **Host-authoritative.** The host's browser runs `src/games/psych/engine.ts`. Players send actions (`join`, `answer`, `vote`) and receive public `PublicState` snapshots. The real answer and answer authorship must never appear in a snapshot before the reveal phase.
2. **Transport is swappable.** All networking goes through `src/lib/transport.ts`. Never import Supabase realtime directly in UI code.
3. **Timers use host timestamps.** Snapshots carry `phaseEndsAt` and `serverNow`; clients correct for clock offset (`useCountdown`). Never run independent client timers for game phases.
4. **No loading spinners in play.** Prefetch (question pool is warmed in the lobby), cache decks in localStorage, keep UI optimistic.
5. **Engine stays pure and UI-free** so it can be unit tested and reused for new game modes.
6. Mobile first: 44px+ tap targets, inputs >= 16px, `100dvh`, safe-area insets, respects reduced motion.
7. Original content only. Do not copy another game's art, name, characters, or question text. Questions come from our own decks and open sources (Open Trivia DB).

## Where things live
- `src/pages/` screens (Hub, PsychHome, DeckPicker, RoomPage)
- `src/games/psych/` engine, types, `useRoom` hook, countdown
- `src/lib/` transport, profile, decks
- `src/data/seed.json` bundled decks (also the offline fallback)
- `docs/ROADMAP.md` task board; pick an unclaimed task

## Working together (Claude + Antigravity)
- One task per branch: `claude/<task>` or `antigravity/<task>`. Open a PR into `main`. CI must be green.
- Do not edit the same files as an open PR. Check `docs/ROADMAP.md` for the owner column before starting.
- Update `docs/ROADMAP.md` when you start and finish a task.
- Secrets never go in git. Keys live in `.env.local` (gitignored) and Netlify env vars.
