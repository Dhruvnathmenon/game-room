# Roadmap and task board

Status: `todo`, `doing`, `done`. Owner: `claude`, `antigravity`, or `you`.
Branch per task: `<owner>/<task-slug>`. Edit this table in the same PR.

## Setup (one time, by you)
| Task | Owner | Status |
|---|---|---|
| Create Supabase project, run `supabase/schema.sql`, copy URL + anon key | claude | done |
| Create `.env.local` from `.env.example` | claude | done |
| `npm run seed` then `npm run import:trivia` | claude | done (3,000+ questions) |
| Push repo to GitHub, connect Netlify, add the two env vars | you + claude | done |

## Build
| Task | Good for | Owner | Status |
|---|---|---|---|
| Hub, profiles, rooms, full Get Psyched game loop (local transport) | claude | claude | done |
| Test the Supabase transport end to end with real devices | claude | | doing (3 tabs verified, phones pending) |
| Host migration: if the host drops, next player takes over | claude | | todo |
| Rejoin after refresh (restore player state from a snapshot) | claude | | todo |
| Sound effects and haptics (tap, lock, reveal, win) | antigravity | antigravity | done |
| Polish: animations, deck art, illustrated avatars, dark mode | antigravity | | todo |
| Custom deck editor UI + CSV import | antigravity | | todo |
| Custom modes API (`GameMode` interface: scoring, prompts, timers) | claude | | todo |
| Mode: acronyms, captions, "real or fake" | either | | todo |
| Stats and leaderboard page from `profiles` | either | | todo |
| Unit tests for `engine.ts` (vitest) | either | | todo |
| Game #2: Impostor (Undercover - Local Pass & Play + Online) | antigravity | antigravity | done |
| Game #3: ROLECALL (Role Models spin-off: 1-to-1 drag matching & Frankenstein rounds) | antigravity | antigravity | done |
| Retro Lab Engine Brand Kit (Role Models style: cream canvas, zero-blur hard shadows, Paytone One / Jakarta Sans) | antigravity | antigravity | done |
| Massive content expansion (487 Psych questions in 6 decks, 210 Rolecall archetypes in 21 categories, 158 Impostor word pairs, seeded into Supabase) | antigravity | antigravity | done |
| 18+ Adult Mode across all games (After Dark Psych deck, 40 spicy Impostor pairs, 4 spicy Rolecall categories with host toggles) | antigravity | antigravity | done |

## Ideas parking lot
- Spectator mode, reactions, room chat
- Per-room custom house rules (points, round count, timers)
- AI-generated questions through a free Netlify function
