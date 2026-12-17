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
│       └── README.md                        # Target home for Room 404 JSON + Higgsfield shot list
├── design/
│   └── README.md                            # Ready for ~/Desktop/hush design import
└── apps/
    └── web/                                 # Web application workspace
```
