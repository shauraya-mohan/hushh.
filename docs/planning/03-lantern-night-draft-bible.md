# Story #1 Bible & 240-Credit Higgsfield Shot List

> Lantern Night: a PG-13 romantic anime vertical slice with 11 scene nodes, 3 paths and 3 endings, plus every Higgsfield still and clip, budgeted at about 211 of 240 credits.

## Pitch

On the last night of a university winter lantern festival, you're stuck on the rooftop crew with Rei, the brilliant and prickly lighting lead. You have until midnight to light the final lantern together, and to work out whether she hates you or has been sketching you since week one.

- **Format:** Slide-style visual novel. Each node is a looping animated clip, a few lines of dialogue and 3 choices. The AI matches what the player does to one of the pre-built cases and can rephrase dialogue, but it never invents new branches.
- **Setting:** Hoshimi University (fictional), the architecture building rooftop, the festival quad, a stairwell and a photo booth. 11:00 PM to midnight.
- **Rating:** SFW, romantic and suggestive (PG-13): charged closeness, near-kisses, jacket sharing, winks. No nudity, no explicit content.
- **Ages:** Everyone is an adult university student: Rei is 23, Mika 24, the player 22. Final-year and grad students only. No school uniforms and no childlike features in any prompt.
- **Playtime:** About 6 to 8 minutes per run. 3 endings plus flag combinations make 3 to 5 replays worth it.

## Cast sheet (Yam-style)

|  | Rei Kurosawa (love interest, animated) | Mika Aoyama (side character, stills only) |
| --- | --- | --- |
| Age and role | 23, final-year architecture student and the festival's lighting lead | 24, grad-school TA and Rei's chaotic best friend |
| Wants | To pull off a perfect final lantern, and to have someone see the work rather than just the lights | To push Rei into admitting she likes someone |
| Fears | Being seen as soft, and things breaking because she let someone help | Rei spending another festival alone on that roof |
| Secret | She's been sketching the player since the first week of term | She rigged the crew roster so the two of you would share the rooftop |
| Speech style | Dry, clipped and sarcastic. Her tells are technical excuses ('purely heat efficiency'). Goes quiet when she's flustered | Loud and fast, in ALL CAPS energy. She narrates other people's feelings out loud |
| Affinity tells | Low: sends you 'over there.' Mid: teasing bets. High: keeps your scarf and says 'every year' | Not tracked. She drives the funny path |

## Visual design tokens (paste into every prompt)

Keep these strings word-for-word in every generation so faces, palette and outfit stay locked. Build the Rei and Mika lock sheets (S01 to S10) first and attach the best front view as the character reference on every later still and clip.

```text

```

## Story map

Three paths fan out from N01 (sweet: help, bold: tease, funny: snack) and cross over at N05 and N07, so players can change course mid-run. Every path ends at N11 Midnight, where state gates the ending.

**Flow Diagram:**
- **N01 · The Wrong Rooftop**
- **N02 · Tangled Wires**
- **N03 · Sparring**
- **N04 · Taiyaki Diplomacy**
- **N05 · The Sketchbook**
- **N06 · The Bet**
- **N07 · Mika Interrupts**
- **N08 · Lanterns Rise**
- **N09 · Too Close**
- **N10 · Photo Booth Chaos**
- **N11 · Midnight**
- **END · A Lantern for Two**
- **END · Dare Accepted**
- **END · Missed the Countdown**

**Transitions:**
- `n01` → `n02`
- `n01` → `n03`
- `n01` → `n04`
- `n02` → `n05`
- `n02` → `n04`
- `n03` → `n06`
- `n03` → `n05`
- `n03` → `n07`
- `n04` → `n05`
- `n04` → `n03`
- `n04` → `n07`
- `n05` → `n08`
- `n05` → `n06`
- `n05` → `n07`
- `n06` → `n09`
- `n06` → `n10`
- `n07` → `n10`
- `n07` → `n08`
- `n08` → `n11`
- `n09` → `n11`
- `n10` → `n11`
- `n11` → `end_sweet`
- `n11` → `end_bold`
- `n11` → `end_funny`

## Nodes, choices and pre-built cases

| Node | Clip | Choices shown | Pre-built cases → next (affinity, flags) |
| --- | --- | --- | --- |
| N01 The Wrong Rooftop | C01_rooftop_idle | Grab the other end of the cable / "So you're the famous Lantern Tyrant." / "I mostly volunteered for the free taiyaki." | Player offers real help → n02 (+1; helper) \| Player teases or flirts → n03 (+1; teaser) \| Player jokes or deflects → n04 (0; clown) \| Anything else or rude → n04 (-1) |
| N02 Tangled Wires | C02_wire_hands | Steady her hands with yours / "You designed all of this? It's beautiful." / "If I get electrocuted, tell my mom I was brave." | Player steadies her hands → n05 (+2; steady_hands) \| Player compliments her design → n05 (+1; admirer) \| Player jokes → n04 (0; clown) |
| N03 Sparring | C03_lean_smirk | "Deal. And when I win, you owe me a dance." / "I'd rather watch you show off." / Light it while she's still talking | Player accepts with stakes → n06 (+1; bet_on) \| Player flatters → n05 (+1; admirer) \| Player cheats or causes chaos → n07 (0; clown, cheated) |
| N04 Taiyaki Diplomacy | C04_taiyaki_laugh | Give her the less-squashed one / "Sixty percent for the second one." / Wave at the girl yelling from the stairwell | Player is kind → n05 (+1; kind) \| Player negotiates or flirts → n03 (+1; teaser) \| Player gets distracted → n07 (0; met_mika) |
| N05 The Sketchbook | C05_sketchbook_wind | Hand it back. "It's really good." / "Scale reference. Sure. Can I get a signed copy?" / "I didn't see anything. At all. Nope." | Player is respectful and sincere → n08 (+2; sketch_seen) \| Player teases → n06 (+1; teaser) \| Player denies awkwardly → n07 (0; clown) |
| N06 The Bet | C06_lantern_race | Pull back a millimetre and let her win / Hold her gaze and don't move / Blow the flame out with a dramatic gasp | Player lets her win, flirty → n09 (+2; too_close) \| Player holds the tension → n09 (+2; too_close, bold) \| Player sabotages for laughs → n10 (0; clown) |
| N07 Mika Interrupts | C07_rei_pout | Go with Mika (and glance back at Rei) / "Sorry, I promised Rei I'd stay." / "Only if Rei comes too." | Player leaves with Mika → n10 (-1; jealous_rei) \| Player stays loyal → n08 (+2; loyal) \| Player invites Rei → n10 (+1; photo_trio) |
| N08 Lanterns Rise | C08_lanterns_rise | Offer your hand / "I asked for the rooftop shift. On purpose." / "Statistically, one of those is landing on the library." | Player offers hand → n11 (+1; held_hand) \| Player confesses → n11 (+2; confessed) \| Player deflects → n11 (0; clown) |
| N09 Too Close | C09_jacket_share | Wrap your jacket around both of you / "I believe I'm owed a dance." / Hand her your scarf and step back | Player shares the jacket → n11 (+1; shared_jacket, bold) \| Player claims the dance → n11 (+1; danced, bold) \| Player is gentle and gives space → n11 (+1; kind) |
| N10 Photo Booth Chaos | C10_photobooth | Grab Rei's hand and sprint for the stairs / Give Rei the photo strip / "One more photo?" | Player runs with Rei → n11 (+2; held_hand) \| Player gives the photo strip → n11 (+1; photo_strip) \| Player is oblivious → n11 (-1; late) |
| N11 Midnight | C11_countdown | Say what you actually feel / "Dare me to stay till sunrise." / Panic and say "Happy New Year" | Sweet ending: sincere + high affinity → end_sweet (+1; ending_sweet; needs affinity ≥ 8 and any of sketch_seen/steady_hands/held_hand/loyal/confessed) \| Bold ending: teasing path + affinity → end_bold (+1; ending_bold; needs affinity ≥ 6 and any of too_close/bold/shared_jacket/danced) \| Funny ending: fallback / low affinity / panic → end_funny (0; ending_funny; needs fallback) |

## Endings

## Sample dialogue

> "You're the replacement? Great. The last one tripped over my main cable and blacked out half the quad. Touch nothing. Breathe quietly."
> — *Rei, N01 The Wrong Rooftop*

> "I drew it on day one. Before I knew you'd be... like this. Annoyingly decent."
> — *Rei, N05 The Sketchbook (gentle case)*

> "This is a heat-efficiency decision. Purely technical. Don't 'of course' me."
> — *Rei, N09 Too Close (jacket case)*

> "Hi! I'm the best friend. I've heard nothing about you, which means she likes you."
> — *Mika, N07 Mika Interrupts*

## Credit math

First take costs 126 credits. With the planned retakes and still rerolls it comes to 210.9 of the 240 cap, leaving 29.1 in reserve. Video retakes work out to 1.69x the first-take video cost.

| Metric | Value | Note |
| --- | --- | --- |

- **11 loops and moments, Kling 3.0 720p:** 82.5
- **3 hero endings, Kling 4.0 720p:** 37.5
- **Video retakes (9 clips get 1 each):** 82.5
- **50 Soul 2.0 stills + 20 rerolls:** 8.4
- **Reserve (do not spend without sign-off):** 29.1

- The 9 clips that get a retake are the 3 endings plus the 6 with hands, two people or complex motion (C02, C05, C06, C09, C10, C11). The 5 simple idle loops get zero retakes. Fix those with a new start frame or ping-pong looping in the player instead.
- If the reserve has to cover more, it pays for 3 extra Kling 3.0 retakes (22.5), which still lands at 233.4.
- If Soul gens are included free on the plan, the stills line drops to 0 and the total becomes 202.5.
- Always check the number on the Generate button before you click. Extra reference inputs can raise Kling 4.0's rate.

## Production sheet: clips

| Clip ID | Used in | Model and settings | Credits | Retakes | Max spend | Start frame |
| --- | --- | --- | --- | --- | --- | --- |
| C01_rooftop_idle | n01 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 0 | 7.5 | S17 |
| C02_wire_hands | n02 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 1 | 15 | S18 |
| C03_lean_smirk | n03 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 0 | 7.5 | S19 |
| C04_taiyaki_laugh | n04 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 0 | 7.5 | S20 |
| C05_sketchbook_wind | n05 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 1 | 15 | S21 |
| C06_lantern_race | n06 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 1 | 15 | S22 |
| C07_rei_pout | n07 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 0 | 7.5 | S23 |
| C08_lanterns_rise | n08 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 0 | 7.5 | S24 |
| C09_jacket_share | n09 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 1 | 15 | S25 |
| C10_photobooth | n10 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 1 | 15 | S26 |
| C11_countdown | n11 | Kling 3.0 · 720p · 5s · sound off (or Kling 4.0 Flash 720p 5s) | 7.5 | 1 | 15 | S27 |
| C12_end_sweet | end_sweet | Kling 4.0 · 720p · 5s · sound off | 12.5 | 1 | 25 | S28 |
| C13_end_bold | end_bold | Kling 4.0 · 720p · 5s · sound off | 12.5 | 1 | 25 | S29 |
| C14_end_funny | end_funny | Kling 4.0 · 720p · 5s · sound off | 12.5 | 1 | 25 | S30 |

## Ready-to-paste clip prompts

Upload the start-frame still (image-to-video), paste the prompt and set the negative prompt. For loops, also use the start still as the end frame if the model offers an end-frame slot; otherwise the player ping-pongs the clip.

```text

```

## Production sheet: stills (Soul 2.0, 0.12 credits each)

| Still ID | Group | Shot | Gens | Credits |
| --- | --- | --- | --- | --- |
| S01 | Rei lock sheet | front neutral | 1 | 0.12 |
| S02 | Rei lock sheet | 3/4 view | 1 | 0.12 |
| S03 | Rei lock sheet | full-body turnaround | 1 | 0.12 |
| S04 | Rei lock sheet | smile | 1 | 0.12 |
| S05 | Rei lock sheet | blush | 1 | 0.12 |
| S06 | Rei lock sheet | smirk | 1 | 0.12 |
| S07 | Mika lock sheet | front neutral | 1 | 0.12 |
| S08 | Mika lock sheet | 3/4 grin | 1 | 0.12 |
| S09 | Mika lock sheet | full body | 1 | 0.12 |
| S10 | Mika lock sheet | shocked | 1 | 0.12 |
| S11 | Background | rooftop at dusk | 1 | 0.12 |
| S12 | Background | rooftop at night with rig | 1 | 0.12 |
| S13 | Background | festival quad below | 1 | 0.12 |
| S14 | Background | stairwell door | 1 | 0.12 |
| S15 | Background | photo booth interior | 1 | 0.12 |
| S16 | Background | lantern-filled sky | 1 | 0.12 |
| S17 | Start frame and poster | C01_rooftop_idle (poster for n01) | 1 | 0.12 |
| S18 | Start frame and poster | C02_wire_hands (poster for n02) | 1 | 0.12 |
| S19 | Start frame and poster | C03_lean_smirk (poster for n03) | 1 | 0.12 |
| S20 | Start frame and poster | C04_taiyaki_laugh (poster for n04) | 1 | 0.12 |
| S21 | Start frame and poster | C05_sketchbook_wind (poster for n05) | 1 | 0.12 |
| S22 | Start frame and poster | C06_lantern_race (poster for n06) | 1 | 0.12 |
| S23 | Start frame and poster | C07_rei_pout (poster for n07) | 1 | 0.12 |
| S24 | Start frame and poster | C08_lanterns_rise (poster for n08) | 1 | 0.12 |
| S25 | Start frame and poster | C09_jacket_share (poster for n09) | 1 | 0.12 |
| S26 | Start frame and poster | C10_photobooth (poster for n10) | 1 | 0.12 |
| S27 | Start frame and poster | C11_countdown (poster for n11) | 1 | 0.12 |
| S28 | Start frame and poster | C12_end_sweet (poster for end_sweet) | 1 | 0.12 |
| S29 | Start frame and poster | C13_end_bold (poster for end_bold) | 1 | 0.12 |
| S30 | Start frame and poster | C14_end_funny (poster for end_funny) | 1 | 0.12 |
| S31 | Rei reaction | surprised | 1 | 0.12 |
| S32 | Rei reaction | smirk | 1 | 0.12 |
| S33 | Rei reaction | eye-roll | 1 | 0.12 |
| S34 | Rei reaction | blush | 1 | 0.12 |
| S35 | Rei reaction | soft smile | 1 | 0.12 |
| S36 | Rei reaction | small laugh | 1 | 0.12 |
| S37 | Rei reaction | shocked | 1 | 0.12 |
| S38 | Rei reaction | flustered | 1 | 0.12 |
| S39 | Rei reaction | wink | 1 | 0.12 |
| S40 | Rei reaction | close-up flustered | 1 | 0.12 |
| S41 | Rei reaction | hand-hold | 1 | 0.12 |
| S42 | Rei reaction | jacket close | 1 | 0.12 |
| S43 | Rei reaction | running laugh | 1 | 0.12 |
| S44 | Rei reaction | facepalm | 1 | 0.12 |
| S45 | Rei reaction | pout (spare) | 1 | 0.12 |
| S46 | Rei reaction | thinking (spare) | 1 | 0.12 |
| S47 | Mika reaction | wave | 1 | 0.12 |
| S48 | Mika reaction | dragging player | 1 | 0.12 |
| S49 | Mika reaction | grin | 1 | 0.12 |
| S50 | Avatar | player silhouette avatar | 1 | 0.12 |

## Still prompt templates

```text

```

## Production order

1. **Lock the look (about 2 credits)** — Make S01 to S10 and pick one front view each for Rei and Mika. Every later generation references these.
2. **Backgrounds and start frames (about 2.5 credits)** — Make S11 to S30 and approve all 14 start frames before you spend any video credits. Iterating on stills costs 60x less than iterating on video.
3. **Act 1 video test (C01 to C04, 30 credits)** — Drop the clips into the web UI and check that the loops are seamless and the face stays consistent. Fix the prompts before the rest.
4. **Remaining loops (C05 to C11, 52.5 credits plus retakes)** — Retake only the 6 clips that have a retake budgeted.
5. **Endings last (C12 to C14 on Kling 4.0, 37.5 credits plus retakes)** — Do these once the face and palette are proven.
6. **Reactions and avatars (about 2.3 credits)** — S31 to S50. Download every keeper right away, because Higgsfield links expire after about 7 days.

> **Content guardrails:** Every prompt says adult and 23 or 24 and includes the negative list. Characters stay fully clothed, contact is limited to hands, a shared jacket and foreheads, and endings fade before any kiss. Reject any generation where a character reads as younger.

## Web UI hookup

- The story package is at /workspace/story1.json: 11 nodes, 33 pre-built cases and 3 endings, with asset paths under /assets/story1/.
- A case clipUrl points to a reaction still (.webp) or, for the ending cases, to the ending clip (.mp4). The player should check the file extension and show stills with a slow Ken Burns pan.
- Dialogue lines are { speaker, text }. The N11 cases add an optional requires: { minAffinity, flagsAny } field that the evaluator must respect.
- Clamp affinity to the 0 to 10 range. Until the AI evaluator is wired up, map each choice id to the case with the matching prefix.
