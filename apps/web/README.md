# hushh web player (Room 404, Acts 1 to 3)

Next.js 16 app that plays Room 404 Act 1 (Scenes 1-5), Act 2 (Scenes 6-11, with 8B, 10C and 10B) and Act 3 (Scenes 13-18) in the Claude Design player. Typed moves are answered by Hana through the OpenAI API, and saves can optionally sync to Supabase.

## Run it

```bash
cd apps/web
npm install
cp .env.example .env.local   # optional: OPENAI_API_KEY for AI replies, Supabase keys for cloud saves
npm run dev                  # http://localhost:3000
```

- `/` Explore, `/story/room-404` story page (with the intro clip as its trailer), `/library` library and profile, `/play/room-404` the player. The first visit runs the age check, name and how-it-plays flow. `/play/room-404?new=1` starts over from Act 1.
- Phone-sized screens get the full-bleed mobile player; wide screens get the desktop layout with the scene list, meters and controls. Keys: number keys pick a reply, `Enter` sends a typed move, `Space` or right arrow goes to the next beat, `Esc` closes the log.

Scripts: `npm test` (Vitest), `npm run lint` (strict TypeScript check), `npm run build`, `npm run story:build`, `npm run test:db` (applies the Supabase migrations to a scratch local Postgres and runs the RLS checks).

## Deploy on Vercel

Import the repository in Vercel and use these settings:

| Setting | Value |
| --- | --- |
| Root Directory | `apps/web` |
| Framework Preset | Next.js (detected) |
| Install Command | default (`npm install`; uses `package-lock.json`) |
| Build Command | default (`npm run build`, which runs `next build`) |
| Output Directory | default (`.next`) |
| Node.js Version | 20.x or newer (22.x is fine) |

Environment variables (Project Settings > Environment Variables):

| Name | Required | Exposed to the browser | Notes |
| --- | --- | --- | --- |
| `OPENAI_API_KEY` | No | No, server only | Turns on Hana's AI replies. Without it, typed moves use the scripted replies. `OPEN_AI_KEY` is accepted as a fallback name when `OPENAI_API_KEY` is not set. |
| `OPENAI_MODEL` | No | No | Defaults to `gpt-5.4-mini`. |
| `OPENAI_BASE_URL` | No | No | Only for a proxy. |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Yes | Supabase project URL. Turns on cloud saves together with the key below. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Yes | The anon key. Or set `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_...`) instead. |

`NEXT_PUBLIC_*` values are inlined at build time, so redeploy after changing them. Never add the Supabase service-role or `sb_secret_` key: the app doesn't need it, and the client refuses to start the sync if it is given one. The Vercel Supabase integration sets `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, which is all the app reads; the other variables it adds are not used.

`/api/hana` runs as a Node.js function with a 35 second limit. Its rate limit (20 typed moves per minute per IP) is kept in memory per function instance.

## Supabase (optional cloud saves)

Without the two `NEXT_PUBLIC_SUPABASE_*` variables the game saves to `localStorage` only, and the Supabase client is never loaded. With them:

1. Run `supabase/migrations/20261218000000_player_saves.sql` (repo root), with `supabase db push` or by pasting it into the SQL editor.
2. Turn on anonymous sign-ins: Authentication > Sign In / Providers > Allow anonymous sign-ins. It's a good idea to turn on CAPTCHA (Turnstile) for anonymous sign-ins in production as well.

On first load each browser signs in as an anonymous Supabase user (`supabase.auth.signInAnonymously()`). `src/lib/cloud.ts` then pulls any newer cloud copy and mirrors every local change, debounced, to:

- `player_profiles`: name, pronouns, age check, sound and onboarding state, and saved stories.
- `story_saves`: one row per player per story, with the current beat, act, scene, Tension, Connection, flags and choices as columns, and the full save (path, typed lines, the last 25 rewind snapshots) in `state`.
- `story_completions`: one row each time an act is finished, with the final pick, the stats and the flags.

Row Level Security limits every row to `auth.uid()`; the anon role has no access. Play never waits on the network: if Supabase is down or anonymous sign-ins are off, the game keeps saving locally and logs a warning. Images and clips are served from `public/` by Vercel's CDN, so there is no Storage bucket.

## How the story is wired

- `stories/room-404/act1-script.md`, `act2-script.md` and `act3-script.md` are the source. `npm run story:build` compiles them into `src/story/room-404.json` and fails if a beat has no image (`public/story/room-404/act1/`, `act2/` and `act3/`, named by beat id; the scripts' `images/<beat>.png` maps to `<beat>.jpg`) or a clip is missing.
- Each tap moves to the next beat and shows that beat's image. The last opening beat of a scene shows its choices. A choice runs its own branch beats, then rejoins the first beat of the next scene. Scene 4 offers ally and cocky; Scenes 7, 8 and 10 use their own choice kinds (observant, respectful / joke / lingered, safe), tagged with the walkthrough's tone colour. Scene 8 then opens the bathrobe scene 8B, and Scene 10 opens the morning bathrobe scene 10C.
- Scene 11 offers two side moves (ally, cocky). Their three beats lead back to the path A / B / C choice, which ends Act 2. Path A continues into Scene 13A, path B into 13B, path C into 13C.
- Paths: every Act 1 path (324) shows 34 beats. Every Act 2 path shows 56 beats, or 59 with a Scene 11 side move. Every Act 3 path shows 39 beats. The tests walk all of them.
- Acts: the end of Act 1 shows an act card with "Start Act 2". Act 2 continues with the same Tension, Connection and flags. The end of Act 2 shows a card titled by the path (The Rooftop, The Fireside, The Bar), with "Start Act 3", "Pick another path" (rewinds the path choice) and "Replay Act 2". The end of Act 3 shows a "to be continued" card titled by the Scene 18 answer.
- Reset story: the right rail on desktop, and the round button under the back arrow on phones, ask for confirmation and then start the run over at Act 1's first beat (`src/lib/reset.ts`). It replaces the local save with a fresh one, deletes the player's `story_saves` row when Supabase is on, and keeps the profile and finished-act records.
- `src/story/engine.ts` holds the rules. Tension and Connection run 0-100 and start at 5, because the walkthrough's ending gates use that scale (for example C >= 70). The meters read out of 10 with the start at 5/10: 0-5 shows one to one, and 5-100 is spread over 5-10. Act 2 sets `noticed_ticket_lie`, `washroom_reaction`, `borrowed_shirt`, `pillow_wall_status`, `branch_path` and, through the Scene 11 side moves, `odile_ally` and `lies_caught`. Act 3 sets `rooftop_tease`, `fireside_confided`, `theo_challenged`, `bar_kiss_bluff`, `ruben_hint`, `blanket_shared` and `stand_off_answer`.
- Saves from part 1 (Act 1 only, save version 1) are migrated on load; a save that ended Act 1 opens on the "Start Act 2" card. A save that ended Act 2 opens on the "Start Act 3" card.

## Video

- `intro` (slot V01) plays `public/story/room-404/video/intro-room404-setup-480p.mp4` once before Scene 1, then moves on by itself; a tap skips it.
- `s04-b1` (slot V02) loops `s04-checkin-whisper-480p.mp4`, Hana's whisper at the check-in desk.
- `s08r-b1`, `s08r-b2` and `s10r-b1` loop the three bathrobe clips (`robe-1-found-the-bathrobe-480p.mp4`, `robe-2-eyes-up-here-480p.mp4`, `robe-3-armour-morning-480p.mp4`).
- `s13a-b1`, `s13b-b1` and `s13c-b1` (slot V13) loop `act3-snow-walk-hana-480p.mp4`, Hana on the snow walk that opens Act 3.
- Clips autoplay muted with `playsInline` and the beat's still as the poster, which is what iOS and Android allow without a tap. With sound on, the player tries to unmute and falls back to muted if the browser refuses. If a clip fails to load, the still is shown instead.
- `s05-b1` (V00) is still a placeholder slot. To add a clip, set its `src` in `scripts/build-story.mjs` and rebuild the story.

## Typed moves and Hana

- On any choice beat the player can type a line. The player sends `POST /api/hana` with the choice beat id. The server builds the prompt from the scene setting, the scene so far, earlier choices as facts (from the save's flags), each offered branch's preset line, scripted reply and next beat, and the typed line. It calls OpenAI (`OPENAI_MODEL`, default `gpt-5.4-mini`) with a strict JSON schema whose branch enum is the beat's choices. The model returns the closest branch and a short in-character reply that leads into that branch's next beat.
- The player shows the typed line and Hana's reply on the branch's first beat, labels how it was read, applies that branch's stats and flags, and continues down the branch.
- `OPENAI_API_KEY` (or the fallback name `OPEN_AI_KEY`) is read only on the server (`src/lib/hana.ts` imports `server-only`). If it is missing, the call fails, or the rate limit is hit, a keyword classifier picks the branch and the scripted reply is used, so the story never stalls.

## Local saves

`localStorage` keys: `hushh.profile.v1` (age check, name, pronouns, sound), `hushh.save.room-404.v1` (position, stats, flags, choices, typed lines, rewind stack, act card), and `hushh.progress.v1` (saved stories, finished acts). The Supabase sync session is kept under `hushh.auth`.
