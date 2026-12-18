# hushh web player (Room 404, part 1)

Next.js 16 app that plays Room 404 Act 1 (Scenes 1-5) in the Claude Design player, with typed moves answered by Hana through the OpenAI API.

## Run it

```bash
cd apps/web
npm install
cp .env.example .env.local   # optional: add OPENAI_API_KEY to turn on AI replies
npm run dev                  # http://localhost:3000
```

- `/` Explore, `/story/room-404` story page, `/library` library and profile, `/play/room-404` the player (first visit runs the age check, name and how-it-plays flow). `/play/room-404?new=1` starts Act 1 over.
- Phone-sized screens get the full-bleed mobile player; wide screens get the desktop layout with the scene list, meters, and controls. Keys: `1`-`4` pick a reply, `Enter` sends a typed move, `Space` or right arrow goes to the next beat, `Esc` closes the log.

Other scripts: `npm test` (Vitest), `npm run lint` (TypeScript), `npm run build`, `npm run story:build`.

## How the story is wired

- `stories/room-404/act1-script.md` is the source. `npm run story:build` compiles it into `src/story/act1.json` (beats, lines, choices, stats, branch links) and fails if a beat has no image in `public/story/room-404/act1/`.
- Each tap moves to the next beat and shows that beat's image. The last opening beat of each scene shows the choices. A choice runs its own branch beats, then rejoins the first beat of the next scene. Scene 4 has four choices (banter, sweet, ally, cocky). Every one of the 162 paths shows 34 beats.
- `src/story/engine.ts` holds the rules: Tension and Connection start at 5 on a 0-100 scale and move only on choices, using the script's numbers. The UI shows them out of 10, as the walkthrough asks. All walkthrough flags exist; Act 1 sets `odile_ally` (Scene 4 ally) and `lies_caught` (+1 on Scene 4 cocky).
- Video slots: a beat can carry `video: { slot, src }`. `s01-b1` (V01), `s04-b1` (V02) and `s05-b1` (V00) have placeholder slots with `src: null`, so they show the still. Set `src` to a clip and the player plays it, with the still as its poster.

## Typed moves and Hana

- On a choice beat the player can type a line. `POST /api/hana` sends the scene setting, the scene so far, each branch's preset line, scripted reply and next beat, and the typed line to OpenAI (`OPENAI_MODEL`, default `gpt-5.4-mini`) with a strict JSON schema. The model returns the closest branch and a short in-character reply from Hana that leads into that branch's next beat.
- The player shows the typed line and Hana's reply on the branch's first beat, labels which tone it was read as, applies that branch's stats and flags, and continues down the branch.
- `OPENAI_API_KEY` is read only on the server (`src/lib/hana.ts` imports `server-only`). If it is missing, the call fails, or the rate limit (20 per minute per IP) is hit, a keyword classifier picks the branch and the scripted reply is used, so the story never stalls.
- `OPENAI_BASE_URL` is optional, for proxies or a local mock.

## Saves

Part 1 keeps everything in `localStorage` on the device: `hushh.profile.v1` (age check, name, pronouns, sound), `hushh.save.room-404.v1` (position, stats, flags, choices, typed lines, rewind stack), and `hushh.progress.v1` (saved stories, finished acts). These are the seams to replace with Supabase.
