# Antigravity setup

Give Antigravity this file (or point it at the repo). Everything it needs is here and in `AGENTS.md`.

## 1. Open the project
- Clone: `git clone https://github.com/Dhruvnathmenon/game-room.git` then open the folder in Antigravity.
- `npm install`, then `npm run dev`. It works with no backend (same-browser tabs).
- For online mode create `.env.local` (gitignored) with the two values below.

```
VITE_SUPABASE_URL=https://fekkasxkmhadmxzajwod.supabase.co
VITE_SUPABASE_ANON_KEY=<copy from Netlify env vars or the Supabase dashboard: Settings > API > anon public>
```

## 2. Project facts
| Thing | Value |
|---|---|
| Repo | https://github.com/Dhruvnathmenon/game-room (private, branch `main`) |
| Live site | https://game-room-dhruv.netlify.app |
| Netlify site id | `da5cc668-e352-4ace-b281-9e4600393615` (name `game-room-dhruv`) |
| Supabase project ref | `fekkasxkmhadmxzajwod` (name `game-room`, Mumbai) |

**Off limits:** the Netlify site `clipgrow` and the Supabase project `sxfleojoydkzihpvhkms` belong to other work. Never read, modify, pause, or delete them.

## 3. Connectors (MCP servers)
Add these in Antigravity's MCP settings (Agent panel, then MCP servers, then manage/edit raw config; the exact menu names can differ by version). Each one asks you to sign in or paste a token in your own browser or settings. Never paste tokens into chat or commit them.

```json
{
  "mcpServers": {
    "supabase-game-room": {
      "serverUrl": "https://mcp.supabase.com/mcp?project_ref=fekkasxkmhadmxzajwod"
    },
    "netlify": {
      "command": "npx",
      "args": ["-y", "@netlify/mcp"]
    },
    "github": {
      "serverUrl": "https://api.githubcopilot.com/mcp/",
      "headers": { "Authorization": "Bearer <YOUR_GITHUB_PAT>" }
    }
  }
}
```

Notes:
- The Supabase URL is scoped to this one project with `project_ref`, so the agent cannot touch your other project.
- Create the GitHub token at github.com > Settings > Developer settings > Fine-grained tokens, limited to the `game-room` repo only (Contents and Pull requests: read/write).
- If a field name differs in your Antigravity version (`serverUrl` vs `url`), follow its own docs. The servers themselves are the standard ones.

## 4. Starter prompt (paste into Antigravity)
```
Read AGENTS.md and docs/ROADMAP.md in this repo first and follow them exactly.
You are working with Claude Code on the same repo, so use one branch per task named antigravity/<task>,
open a PR into main, and never push to main directly. Run `npm run build` before every commit.
Take these roadmap tasks: <list tasks marked antigravity>.
Free tier only. Do not add paid services, and do not touch the clipgrow Netlify site or any Supabase project except fekkasxkmhadmxzajwod.
When done, update docs/ROADMAP.md in the same PR and tell me what to test.
```

## 5. Split of work
- Antigravity: visuals, animation, sounds, deck art, avatars, deck editor UI, PWA polish.
- Claude Code: engine, transport, host migration, custom modes API, tests, infrastructure.
- Both: new games and decks. Check `docs/ROADMAP.md` so you never edit the same files at once.
