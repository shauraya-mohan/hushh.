# Hush

Interactive, animated romance visual novel & AI-directed story platform built around pre-rendered anime clips, stateful Tension × Connection branching, and an LLM Director.

## Open the Interactive Room 404 Blueprint

Open [`docs/room-404-blueprint.html`](./docs/room-404-blueprint.html) directly in any browser (zero external dependencies, works offline or via GitHub Pages). It includes:
- Theatrical 2D anime visual style guide & full cast portrait gallery (click any portrait to zoom)
- Interactive **Character Dossiers** for Hana Sato, Theo Lindqvist, Odile Ferreira, and Ruben Castillo
- **State Engine** with Tension × Connection 2×2 Ending Matrix, 22-scene pacing curve, and 8 state flags
- **Seven Signature Set Pieces** (including the Washroom Barge-In flag & payback loop)
- **22-Scene Branching Tree** (SVG flowchart + interactive Act 1–4 scene & choice browser)
- **Six Alternate Endings** & **240-Credit Asset Plan**

## Play Room 404 (web player)

```bash
cd apps/web && npm install && npm run dev   # http://localhost:3000
```

Acts 1 to 3 (Scenes 1-11, with the bathrobe scenes 8B and 10C, then Scenes 13-18) are playable, ending on a "to be continued" card after the Scene 18 stand-off. Set `OPENAI_API_KEY` in `apps/web/.env.local` to let Hana answer typed moves; without it the player uses the scripted replies. Cloud saves through Supabase are optional. Deploy on Vercel with the project root at `apps/web`. See [`apps/web/README.md`](./apps/web/README.md) for the Vercel settings, environment variables and Supabase setup.

## Repository Structure

```text
hush/
├── docs/
│   ├── room-404-blueprint.html              # Standalone interactive Room 404 Story Blueprint
│   └── planning/
│       ├── 01-heyyyy-market-research.md     # Market research & Heyyyy teardown
│       ├── 02-yam-teardown-engine-aws.md    # Yam teardown, hybrid engine & 10K AWS plan
│       ├── 03-lantern-night-draft-bible.md  # Earlier Lantern Night draft bible & shot list
│       └── 04-brand-typography-palette.md   # Hush brand palette & editorial type systems
├── assets/
│   └── characters/
│       └── room-404/                        # 5 verified v2 OpenAI gpt-image-2 cast portraits
├── stories/
│   ├── lantern-night/
│   │   └── story1.json                      # Initial story-graph JSON schema reference
│   └── room-404/
│       ├── act1-script.md                   # Expanded Act 1 beats (source for the player)
│       ├── act2-script.md                   # Expanded Act 2 beats, including the bathrobe scenes
│       ├── act3-script.md                   # Expanded Act 3 beats (Scenes 13-18)
│       └── walkthrough.md                   # Full story walkthrough: cast, flags, stats, endings
├── design/
│   └── README.md                            # Ready for ~/Desktop/hush design import
├── supabase/
│   ├── migrations/                          # Player profiles, saves and act completions, with RLS
│   └── tests/                               # Local Postgres check of the migrations and RLS
└── apps/
    └── web/                                 # Next.js web player (Room 404 Acts 1-3), Vercel root
```
