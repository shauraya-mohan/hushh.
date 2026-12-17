# Hush: Typography & Brand Systems

> Name and palette are locked. Three editorial type systems compared on real Lantern Night dialogue, with ready-to-paste CSS tokens for the UI build.

## Locked Palette

| Name | Hex | Role |
| --- | --- | --- |
| **Midnight** | `#0B0A10` | Background, scrims |
| **Smoked Glass** | `#1C1726` | Surfaces, at 72% with 16 px blur |
| **Rose** | `#FF3D7F` | Speaker name, focus, the one accent |
| **Amber** | `#FFB547` | Lantern light, affinity gains |
| **Ivory** | `#F4EDE8` | Primary text |
| **Dusk Mauve** | `#A79CB3` | Narration, metadata |

> **Rule of one:** Rose appears once per screen (the speaker name or a focused choice). Amber belongs to the lanterns and affinity gains. Everything else is ivory and mauve on midnight.

## The Three Editorial Type Systems

### System A — Literary Editorial

- **pairing:** Newsreader + Inter
- **blurb:** Warm, bookish and calm. Rei speaks in an optical-size serif, inner thoughts slip into italic, and Inter keeps the choices quiet.
- **display:** `{"family":"'Newsreader', 'Source Serif 4', Georgia, serif","weight":300,"size":44,"lh":1.05,"track":"-0.035em"}`
- **wordmark:** `{"text":"hush","family":"'Newsreader', 'Source Serif 4', Georgia, serif","weight":300,"size":64,"lh":1,"track":"-0.045em"}`
- **dialogue:** `{"family":"'Newsreader', 'Source Serif 4', Georgia, serif","weight":400,"size":19,"lh":1.5,"track":"-0.01em"}`
- **narration:** `{"family":"'Newsreader', 'Source Serif 4', Georgia, serif","weight":300,"size":17,"lh":1.55,"track":"-0.005em","italic":true}`
- **ui:** `{"family":"'Inter', 'Geist', system-ui, -apple-system, sans-serif","weight":400,"size":14,"lh":1.4,"track":"-0.006em"}`
- **meta:** `{"family":"'Inter', 'Geist', system-ui, -apple-system, sans-serif","weight":500,"size":11,"lh":1.2,"track":"0.12em","upper":true}`
- **icon:** h
- **metaStyle:** caps

**Design Tokens (System A):**

```css
:root {
  /* Hush palette (locked) */
  --hush-midnight: #0B0A10;
  --hush-glass: #1C1726;      /* use at 72% + backdrop-filter: blur(16px) */
  --hush-rose: #FF3D7F;       /* single accent: speaker name, focus */
  --hush-amber: #FFB547;      /* lantern light, affinity gains */
  --hush-ivory: #F4EDE8;
  --hush-mauve: #A79CB3;
  --hush-hairline: rgba(255, 255, 255, 0.08);
  --hush-hairline-strong: rgba(255, 255, 255, 0.14);

  /* System A · Literary Editorial (Newsreader + Inter) */
  --type-display: 300 44px/1.05 'Newsreader', 'Source Serif 4', Georgia, serif;
  --track-display: -0.035em;
  --type-wordmark: 300 64px/1 'Newsreader', 'Source Serif 4', Georgia, serif;
  --track-wordmark: -0.045em;
  --type-dialogue: 400 19px/1.5 'Newsreader', 'Source Serif 4', Georgia, serif;
  --track-dialogue: -0.01em;
  --type-narration: italic 300 17px/1.55 'Newsreader', 'Source Serif 4', Georgia, serif;
  --track-narration: -0.005em;
  --type-ui: 400 14px/1.4 'Inter', 'Geist', system-ui, -apple-system, sans-serif;
  --track-ui: -0.006em;
  --type-meta: 500 11px/1.2 'Inter', 'Geist', system-ui, -apple-system, sans-serif;
  --track-meta: 0.12em;
  --meta-transform: uppercase;

  /* Spacing and shape */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px; --space-8: 32px; --space-12: 48px;
  --radius-choice: 6px;
  --radius-stage: 20px;
  --border: 1px solid var(--hush-hairline);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-text: 420ms;  /* dialogue fade-in */
  --dur-ui: 220ms;    /* hover, press */
}

.dialogue { font: var(--type-dialogue); letter-spacing: var(--track-dialogue); color: var(--hush-ivory); max-width: 34ch; }
.narration { font: var(--type-narration); letter-spacing: var(--track-narration); color: var(--hush-mauve); }
.speaker, .meta { font: var(--type-meta); letter-spacing: var(--track-meta); text-transform: uppercase; }
.speaker { color: var(--hush-rose); }
.choice { font: var(--type-ui); letter-spacing: var(--track-ui); border: 1px solid var(--hush-hairline-strong); border-radius: var(--radius-choice); background: rgb(28 23 38 / 0.45); }
.choice:hover { border-color: rgb(255 61 127 / 0.55); }
```

### System B — A24 Cinema

- **pairing:** Instrument Serif + Inter + IBM Plex Mono
- **blurb:** Tall, sharp serif for the wordmark and chapter cards, subtitle-clean Inter for every line, and tiny mono tags like film slate notes.
- **display:** `{"family":"'Instrument Serif', 'Cormorant Garamond', Georgia, serif","weight":400,"size":52,"lh":0.98,"track":"-0.025em"}`
- **wordmark:** `{"text":"hush","family":"'Instrument Serif', 'Cormorant Garamond', Georgia, serif","weight":400,"size":76,"lh":0.9,"track":"-0.03em"}`
- **dialogue:** `{"family":"'Inter', 'Geist', system-ui, -apple-system, sans-serif","weight":400,"size":16,"lh":1.6,"track":"-0.011em"}`
- **narration:** `{"family":"'Instrument Serif', 'Cormorant Garamond', Georgia, serif","weight":400,"size":20,"lh":1.4,"track":"-0.005em","italic":true}`
- **ui:** `{"family":"'Inter', 'Geist', system-ui, -apple-system, sans-serif","weight":400,"size":14,"lh":1.4,"track":"-0.006em"}`
- **meta:** `{"family":"'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace","weight":400,"size":10.5,"lh":1.2,"track":"0.06em","upper":true}`
- **icon:** h.
- **metaStyle:** mono

**Design Tokens (System B):**

```css
:root {
  /* Hush palette (locked) */
  --hush-midnight: #0B0A10;
  --hush-glass: #1C1726;      /* use at 72% + backdrop-filter: blur(16px) */
  --hush-rose: #FF3D7F;       /* single accent: speaker name, focus */
  --hush-amber: #FFB547;      /* lantern light, affinity gains */
  --hush-ivory: #F4EDE8;
  --hush-mauve: #A79CB3;
  --hush-hairline: rgba(255, 255, 255, 0.08);
  --hush-hairline-strong: rgba(255, 255, 255, 0.14);

  /* System B · A24 Cinema (Instrument Serif + Inter + IBM Plex Mono) */
  --type-display: 400 52px/0.98 'Instrument Serif', 'Cormorant Garamond', Georgia, serif;
  --track-display: -0.025em;
  --type-wordmark: 400 76px/0.9 'Instrument Serif', 'Cormorant Garamond', Georgia, serif;
  --track-wordmark: -0.03em;
  --type-dialogue: 400 16px/1.6 'Inter', 'Geist', system-ui, -apple-system, sans-serif;
  --track-dialogue: -0.011em;
  --type-narration: italic 400 20px/1.4 'Instrument Serif', 'Cormorant Garamond', Georgia, serif;
  --track-narration: -0.005em;
  --type-ui: 400 14px/1.4 'Inter', 'Geist', system-ui, -apple-system, sans-serif;
  --track-ui: -0.006em;
  --type-meta: 400 10.5px/1.2 'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace;
  --track-meta: 0.06em;
  --meta-transform: uppercase;

  /* Spacing and shape */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px; --space-8: 32px; --space-12: 48px;
  --radius-choice: 6px;
  --radius-stage: 20px;
  --border: 1px solid var(--hush-hairline);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-text: 420ms;  /* dialogue fade-in */
  --dur-ui: 220ms;    /* hover, press */
}

.dialogue { font: var(--type-dialogue); letter-spacing: var(--track-dialogue); color: var(--hush-ivory); max-width: 34ch; }
.narration { font: var(--type-narration); letter-spacing: var(--track-narration); color: var(--hush-mauve); }
.speaker, .meta { font: var(--type-meta); letter-spacing: var(--track-meta); text-transform: uppercase; }
.speaker { color: var(--hush-rose); }
.choice { font: var(--type-ui); letter-spacing: var(--track-ui); border: 1px solid var(--hush-hairline-strong); border-radius: var(--radius-choice); background: rgb(28 23 38 / 0.45); }
.choice:hover { border-color: rgb(255 61 127 / 0.55); }
```

### System C — Quiet Luxury

- **pairing:** Cormorant Garamond + DM Sans
- **blurb:** Intimate, almost handwritten-letter warmth. Garamond carries the wordmark and Rei's voice; DM Sans stays nearly invisible on the choices.
- **display:** `{"family":"'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif","weight":500,"size":48,"lh":1.02,"track":"-0.02em","italic":true}`
- **wordmark:** `{"text":"hush","family":"'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif","weight":500,"size":70,"lh":0.95,"track":"-0.02em","italic":true}`
- **dialogue:** `{"family":"'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif","weight":500,"size":22,"lh":1.4,"track":"-0.005em"}`
- **narration:** `{"family":"'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif","weight":400,"size":19,"lh":1.45,"track":"0em","italic":true}`
- **ui:** `{"family":"'DM Sans', 'Inter', system-ui, sans-serif","weight":400,"size":13.5,"lh":1.4,"track":"0em"}`
- **meta:** `{"family":"'DM Sans', 'Inter', system-ui, sans-serif","weight":500,"size":10.5,"lh":1.2,"track":"0.16em","upper":true}`
- **icon:** H
- **metaStyle:** caps

**Design Tokens (System C):**

```css
:root {
  /* Hush palette (locked) */
  --hush-midnight: #0B0A10;
  --hush-glass: #1C1726;      /* use at 72% + backdrop-filter: blur(16px) */
  --hush-rose: #FF3D7F;       /* single accent: speaker name, focus */
  --hush-amber: #FFB547;      /* lantern light, affinity gains */
  --hush-ivory: #F4EDE8;
  --hush-mauve: #A79CB3;
  --hush-hairline: rgba(255, 255, 255, 0.08);
  --hush-hairline-strong: rgba(255, 255, 255, 0.14);

  /* System C · Quiet Luxury (Cormorant Garamond + DM Sans) */
  --type-display: italic 500 48px/1.02 'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif;
  --track-display: -0.02em;
  --type-wordmark: italic 500 70px/0.95 'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif;
  --track-wordmark: -0.02em;
  --type-dialogue: 500 22px/1.4 'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif;
  --track-dialogue: -0.005em;
  --type-narration: italic 400 19px/1.45 'Cormorant Garamond', 'EB Garamond', Garamond, Georgia, serif;
  --track-narration: 0em;
  --type-ui: 400 13.5px/1.4 'DM Sans', 'Inter', system-ui, sans-serif;
  --track-ui: 0em;
  --type-meta: 500 10.5px/1.2 'DM Sans', 'Inter', system-ui, sans-serif;
  --track-meta: 0.16em;
  --meta-transform: uppercase;

  /* Spacing and shape */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px; --space-8: 32px; --space-12: 48px;
  --radius-choice: 6px;
  --radius-stage: 20px;
  --border: 1px solid var(--hush-hairline);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-text: 420ms;  /* dialogue fade-in */
  --dur-ui: 220ms;    /* hover, press */
}

.dialogue { font: var(--type-dialogue); letter-spacing: var(--track-dialogue); color: var(--hush-ivory); max-width: 34ch; }
.narration { font: var(--type-narration); letter-spacing: var(--track-narration); color: var(--hush-mauve); }
.speaker, .meta { font: var(--type-meta); letter-spacing: var(--track-meta); text-transform: uppercase; }
.speaker { color: var(--hush-rose); }
.choice { font: var(--type-ui); letter-spacing: var(--track-ui); border: 1px solid var(--hush-hairline-strong); border-radius: var(--radius-choice); background: rgb(28 23 38 / 0.45); }
.choice:hover { border-color: rgb(255 61 127 / 0.55); }
```

## Side-by-Side Comparison

| Criterion | A · Literary Editorial | B · A24 Cinema | C · Quiet Luxury |
| --- | --- | --- | --- |
| **Dialogue legibility on a phone** | Very good | Best (Inter at 16 px) | Good, needs 20 px or more |
| **Wordmark presence** | Soft, warm | Strongest, most cinematic | Elegant, intimate |
| **Romantic, suggestive mood** | Tender | Tense, late-night | Most sensual |
| **Risk** | Can feel like a reading app | Mono tags must stay tiny | Garamond thins out at small sizes |

> **Recommendation:** **System B (A24 Cinema).** The Instrument Serif wordmark gives Hush a film-title identity, Inter keeps dialogue crisp over moving Higgsfield clips, and the mono tags make chapters feel like scenes. Borrow System A's italic narration if B's feels too cold.
