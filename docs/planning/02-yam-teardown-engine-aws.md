# Animated romance story game on the web: Yam teardown, hybrid engine and AWS plan

> A web-only, suggestive-but-safe visual novel where every choice lands on a pre-built animated clip, and an LLM decides which one and rewrites the dialogue. Covers what Yam (YC Fall 2026) really is, how Higgsfield fits at authoring time, the Director and story-graph architecture, the asset budget for Story 1, a four-week build plan, the 10K AWS runtime budget, and the schema that lets the same engine run generated stories later.

## The short answers

- **Yam:** A YC Fall 2026 company (hiyam.ai) that turns a prompt into a playable AI romance sim for women. Open-ended and AI-generated every turn, with mostly static portrait art. Company-reported: 1M beta hours and 3+ hours per daily user.
- **Your wedge:** Curated stories with animated outcomes. Yam generates words on the fly; you ship authored branches whose results play as pre-made animated clips, so every beat is quality-checked and cheap to run.
- **Core idea:** A directed story graph holds the story. An LLM Director only picks which pre-built case fires, nudges affinity and flags, and rewrites the lines inside guardrails. It never generates video at runtime.
- **Story 1 size:** About 31 animated clips, ~100 stills, ~24 scene nodes, ~110 cases and 4 endings. About 29 person-days, so roughly 4 calendar weeks for 3 people at ~20 h/wk (estimate).
- **Higgsfield:** Authoring tool only. Stills with Soul ID, then image-to-video (Seedance, Kling) for loops and reactions. Paid in cash, not with AWS credits. About 159 in clip fees for Story 1 at 3 tries per clip; budget 250 to 350 with rejects and redos (estimate).
- **AWS 10K:** Now covers a tiny runtime (S3, CloudFront, Lambda, DynamoDB, Cognito, Bedrock Nova for the Director). A session costs about a cent or two in LLM calls, so the 10K is limited by the credit expiry date, not by money, until you pass roughly 100,000 sessions a month (estimate).

> **Core takeaway.:** The story is data, not code. If every scene, case, clip and ending lives in one story package that the player engine reads, then Stories 1 to 3 are just content, and a Yam-style prompt-to-story generator later only has to output the same package. Design that package first.

## Yam teardown: the YC company you pointed at

One YC company matches: Yam, Fall 2026 batch, status Active, site hiyam.ai, operated by Yamstudio, Inc. I found no other YC company named Yam. Everything below is from YC's company and launch pages, Yam's own guide, FAQ and pricing pages, its App Store listing and a Nov 10, 2026 Fondo write-up. Engagement numbers are the company's own.

| Question | What I found | Status |
| --- | --- | --- |
| Company and founders | Yam: AI-powered romance sims for women. Founders Shan Zhong (CEO, ex-Instagram and MetaMask), Yu Qin (CTO, ex-TikTok AI creation tools) and Crystal Shan (design, ex-Webex). | Confirmed (YC pages) |
| Pitch | Describe a world and who you want to be, and Yam builds it, populated with AI characters who remember you, react to your choices and have lives of their own. Launched publicly on web; iOS and Android apps are listed in stores. | Confirmed (YC launch, App Store) |
| How prompt to story works | In Create you choose Story, describe the player's role, the cast and the ending to change. Yam drafts the premise, cast, opening and endings. You edit the cast (Wants, Fears, Secret, speech examples), the opening scene with 2 to 4 choices, the structure (length and key beats) and endings (a badge plus a trigger condition), pick an art style, then Build, test play and Publish a link. | Confirmed (Yam guide) |
| Three game types | Sim (a dating reality show with eliminations), Moments (a micro-drama played chapter by chapter, scene by scene) and Story (free roam where scenes unlock as affinity grows). Characters also text you in DMs and group chats. Each turn you pick a suggested reply or write your own. | Confirmed (Yam FAQ) |
| Under the hood (their words) | Three systems: World OS (prompt to setting, characters and storylines), Personality OS (memory, values, motivations, relationships) and a Game Engine (goals, challenges, consequences). | Their marketing; internals not public |
| Visuals | Original portraits drawn in the creator's art style, outfit looks, one photo per date. A reviewer notes the artwork does not change with events and asks for music and sound effects. I found no animated outcomes. | Store review plus guide; not a full audit |
| Catalog | The homepage lists 918 original games and large fandom catalogs (for example 344 Jujutsu Kaisen games). Fondo notes that fandom labels are not evidence of licenses. | Confirmed (homepage, Fondo) |
| Pricing and economy | Free: 60 moves a day, 5 messages to a character use 1 move. Yam currency: 100 Yam for 10 extra moves, packs from 0.99 to 19.99 dollars. Yam Plus 4.99 first month then 9.99 a month; Plus+ 19.99. Stated principle: money never buys his yes, a score or an ending. | Confirmed (pricing page) |
| Rating and audience | App Store 18+ with Mature or Suggestive Themes listed as frequent; 4.3 stars from 42 ratings. Positioned for women. | Confirmed (App Store) |
| Traction | 1M hours of beta play and 3+ hours per daily user since YC. These are company-reported and say nothing about paying users or retention. | Company-reported |

| Dimension | Yam | Your plan |
| --- | --- | --- |
| Where the story comes from | A prompt, then AI drafts and runs it | Your team writes the spine, characters and cases; AI adapts it |
| What happens each turn | AI generates the response to what you did | Choice or text maps to a pre-built case; AI picks it and rewrites lines |
| Visual payoff | Static portraits, looks and date photos | Pre-made animated loops and reaction clips for each situation |
| Format | Chat, DMs and live scenes | Slides: a scene, a choice, an animated result |
| Run cost per turn | A fresh generation every move | A small classification and rewrite call; video is just a cached file |
| Quality control | Varies by creator and model | Every case and clip is reviewed before launch |
| Catalog | Hundreds of user games | 3 stories you own, expandable later |
| Risk it avoids | Coherence drifts as worlds go on (Fondo's point) | The graph owns the plot, so drift is capped |

Read-through for you: Yam proves people want to play inside romantic stories, and its Story builder doubles as a free outline for your schema (premise, cast sheet, opening choices, structure, endings with triggers). Its visible gap is motion and sound, which is your whole angle. Its approach also costs an LLM generation every move, which your design avoids.

## What to borrow from each reference

| Reference | What it is (verified) | What you take |
| --- | --- | --- |
| Summertime Saga | A free-to-download adult visual novel and dating sim with point-and-click exploration, dialogue choices, quests, minigames and animated cutscenes. Funded on Patreon; updates add new animations. | Per-character preset animations and the feeling of choice leads to a payoff. Skip the open map and minigames; use slides. |
| Episode (Pocket Gems) | A free interactive-story app with branching chapters. Passes are a refillable energy currency, gems pay for premium choices and outfits, plus ads and a monthly VIP. Packs run 0.99 to 19.99 dollars. | A proven chapter and premium-choice model that maps to slides. Sell skips, premium choices and looks, never the outcome. |
| Yam | See the teardown above. | The story-builder structure for your schema, the energy and currency pricing ideas and the fairness rule. |

## Core mechanic: directed story graph plus LLM Director

Two layers. The graph is authored and deterministic: nodes, cases, effects, clips, endings. The Director is the only AI at runtime and is boxed in: it must answer with an ID from a list the graph hands it. The result looks open-ended without ever leaving rails you can test.

**Flow Diagram:**
- **Player** (tap a choice or type an action)
- **Engine** (loads node, state, allowed cases)
- **Director (LLM)** (picks case, deltas, rewrites lines)
- **Validator** (schema, allowed IDs, clamp, safety)
- **Case router** (applies effects, picks clip and next node)
- **Slide plays** (preloaded animated clip plus adapted lines)
- **Ending check** (badge if conditions are met)

**Transitions:**
- `a` → `b`
- `b` → `c`
- `c` → `d`
- `d` → `e`
- `e` → `f`
- `f` → `a`
- `e` → `g`

**Sequence:**
1. **Browser** → **CloudFront**: on node entry: preload clips for every likely case
2. **Player** → **Browser**: tap a choice or type text
3. **Browser** → **API (Lambda)**: node id, choice or text
4. **API (Lambda)** → **DynamoDB**: load state
5. **API (Lambda)** → **Bedrock**: state, allowed cases, speech examples, input
6. **Bedrock** → **API (Lambda)**: case id, deltas, mood, lines
7. **API (Lambda)** → **DynamoDB**: validate, apply effects, save
8. **API (Lambda)** → **Browser**: case id, lines, new state
9. **Browser** → **Player**: preloaded clip plays; adapted lines appear

| Piece | Design | Why |
| --- | --- | --- |
| Preset choices | Each preset maps to a case directly, so routing is instant. The LLM is called only to rewrite the reply lines, in parallel with the clip. | Fast and cheap; the clip never waits on the model. |
| Free-text actions | The Director classifies the input into one of 3 to 5 allowed cases for this node, or the node's fallback case if confidence is low. | Feels open without being open. |
| Affinity and flags | Per-character affinity (0 to 100) plus boolean flags. Deltas are clamped per turn (for example plus or minus 6). | Stops the model from skipping to an ending. |
| Dialogue adaptation | Authored base lines plus the case's line template, character wants, fears, secret and speech examples, and the last 3 choices as memory. Max words per case. | Voice stays on-model; replies reference what the player just did. |
| Mood tag to clip | The Director also returns a mood tag (blush, tease, hurt, laugh) that selects from the character's reaction clips if the case allows variants. | Many cases reuse a few clips; this is how 110 cases fit in about 31 clips. |
| Validator and fallbacks | Reject any case ID not in the allowed list, strip unknown flags, enforce word limits and a blocklist, then fall back to the authored line and default case on error or timeout. | The game never breaks on a bad generation. |
| Never at runtime | No video or image generation. Higgsfield clips cost about 35 credits (roughly 1.70 dollars) for 5 seconds at 720p, take a queue, can be flagged and cannot be reviewed. | All motion is pre-made and checked. |

```json

```

The Director's whole output is one small JSON object. The engine, not the model, decides what happens next.

## Story 1 vertical slice: how big is one playable branching story?

Scope for the first story: three adult characters (two romanceable leads, one friend or rival), 5 chapters of about 5 scenes, a hub-and-spoke shape so branches rejoin, and 4 endings. The player is an unseen first-person character, which saves a whole set of art.

| Metric | Value | Note |
| --- | --- | --- |

| Asset | Count | Notes (estimates unless stated) |
| --- | --- | --- |
| Characters | 3 (2 leads, 1 friend or rival) | One Soul ID or reference sheet each, 2 outfits, 6 expressions: 36 stills. |
| Locations | 8 (day and night where useful) | About 16 background stills. Static with a slow camera drift in CSS. |
| Scene nodes | ~24 (5 chapters) | Each node is a slide: background, characters, lines, 2 to 4 choices, optional free text. |
| Choice points and cases | ~36 and ~110 | Many cases share a reaction clip and differ in dialogue and effects. |
| Mood loops | 9 | Idle, happy and upset loops per character. Looping and subtle. |
| Reaction clips | 12 | Blush, laugh, lean in, pull away, surprised, hurt for each lead. |
| Key animated moments | 10 | First meeting, near-kiss, rival confrontation, date highlight, confession and 4 endings. |
| Endings | 4 | Lead A, Lead B, friendship, missed chance. Each is a badge with an affinity and flag condition. |
| Writing | ~10,000 words | About 4,000 for the spine and 6,000 for case lines, plus character sheets. |
| Sound | Music loop and a few SFX | Not generated by Seedance (turn off its audio and use licensed or original tracks). |

| Higgsfield cost math (estimates) | Value |
| --- | --- |
| Clip generations | 31 clips x 3 tries = 93 |
| Credits per 5 s clip | ~35 (Plus plan: 1,200 credits is about 34 Seedance 2.5 clips at 720p, per Higgsfield) |
| Credits for clips | ~3,255 credits, about 159 dollars at 0.049 per credit |
| Stills | ~300 attempts at roughly 0.125 credits each, effectively a few dollars |
| Plan to buy | Plus (59 a month, 1,200 credits) for pilots, Ultra 3,000 credits (129 a month, 45 on annual billing) for the main sprint. Every generation is charged, including rejects. |

Person-days for Story 1 by workstream (estimate, parallelizable across 3 people). Writing and clip QA are the long poles again.

- **Story writing and branch design:** 6
- **Player UI (slides, video layer, preload):** 6
- **Clip generation, picking, encoding:** 6
- **Director (LLM) and validator:** 3
- **Key stills and character refs:** 3
- **QA and playtests:** 3
- **AWS, auth, saves, deploy:** 2

| Week | Build | Gate to pass |
| --- | --- | --- |
| 1 | Pilot first: one character, 3 clips (idle, blush, near-kiss), loop quality, policy test prompts. In parallel: story bible, schema v0, player shell with video layer and preload, AWS account, Budgets, CloudFront and S3. | 3 clips look right on a phone, loops do not pop, nothing flagged |
| 2 | Script and assets for chapters 1 and 2, engine state, affinity, saves, Cognito sign-in, Director v0 (classify and rewrite), validator. | Chapters 1 and 2 playable end to end |
| 3 | Chapters 3 to 5 and the 4 endings, remaining clips, free-text path, fallbacks and moderation of free text. | All 4 endings reachable; no blank or broken case |
| 4 | Preload tuning, mobile QA, music, 15-person playtest, fix list, deploy. | A stranger finishes it; the first clip starts in about a second on 4G (target) |

Timeline reality check: about 4 calendar weeks for 3 people at ~20 h/wk, or about 8 to 10 weeks for one person at ~25 h/wk (estimates from the person-days above). A 10-day Act 1 demo is a safe first milestone. Stories 2 and 3 should take 2 to 3 weeks each because the engine, schema, characters and Higgsfield workflow carry over; reuse the reaction library where the cast repeats.

| Starter premise (all characters 21 or older) | Why it fits a slice |
| --- | --- |
| Lakehouse cafe: you inherit a cafe, two coworkers, one buyer | Few locations, warm tone, natural jealousy and rival beats |
| Late-night ramen shop: a regular, the chef, an old friend returns | One main set, easy night-time lighting, intimate and low-risk visuals |
| Summer festival crew: three weeks to run a night market | Clear ending clock, lots of small choices, simple outfits |

## Higgsfield at authoring time, AWS at runtime

Rule of the stack: Higgsfield makes files, AWS serves files. Nothing generative touches the player's path except one small text call.

**Flow Diagram:**
- **Story bible** (characters, shots list)
- **Key stills** (Soul ID, approve each)
- **Image to video** (Seedance or Kling, start frame)
- **Pick and encode** (trim, loop, MP4 720p, poster)
- **S3** (clips, posters, story package)
- **CloudFront** (cached video delivery)

**Transitions:**
- `a` → `b`
- `b` → `c`
- `c` → `d`
- `d` → `e`
- `e` → `f`

| Higgsfield fact (read Dec 17, 2026) | What it means for you | Status |
| --- | --- | --- |
| Soul ID trains a reusable character reference from 20 to 80 consistent portraits per the help center (the API accepts 1 to 100 images, with model versions v1, v2 and cinema). Higgsfield says it preserves identity across anime styles, with drift on extreme angles or style changes. | Train one reference per character, approve stills first, keep shots simple. Test your own art style before committing. | Verified; quality to be tested |
| Video API lists 22 model families, including Seedance 2.0 and 2.5, Kling 3.0 and O3, Wan 3.0 and Hailuo. Seedance 2.0 image-to-video takes 4 to 15 s, 480p to 4k, an optional end frame and an audio toggle that defaults on. | Use a start still per clip; set the end frame equal to the start for loops (my inference, test it); turn audio off and add your own music. | Verified (docs) |
| Plans: Starter 19 a month for 270 credits, Plus 59 for 1,200, Ultra 129 for 3,000 (annual billing is cheaper). The API has a separate balance. | Ask which one Shauraya has: a web subscription or API credits. Authoring by hand on the web app needs no code. | Verified (pricing page) |
| Outputs: Terms section 4.4 says Higgsfield does not claim ownership or restrict commercial use. The pricing explainer lists commercial use as not included on the Free plan, and visible watermarks appear only on Free. Invisible AI-content markers may remain. | Use a paid plan for anything you ship. | Verified; Free-plan wording conflicts |
| API output files stay available at least 7 days. | Download every pick to S3 immediately and keep the prompt and start still in the manifest. | Verified (docs) |
| Restrictions: no training or fine-tuning any model on outputs, no circumventing filters. Prohibited content includes obscene content, lewd depictions of minors (real or synthetic), non-consensual intimate imagery and impersonation. Flagged generations show NSFW and most are refunded. | Treat Higgsfield as a PG-13 tool. I found no allowance for explicit adult content. | Verified (Terms, Trust, help center) |

| Runtime layer | AWS service | Verified price or limit | Notes |
| --- | --- | --- | --- |
| Web app and clips | S3 plus CloudFront | Flat-rate plans: Free is 0 a month with 100 GB data transfer; Pro is 15 a month with 50 TB and no overage charges | Whether credits apply to flat-rate plans is not confirmed; check Applicable products. |
| API | Lambda behind API Gateway or a function URL | Lambda free tier: 1M requests and 400,000 GB-seconds a month | Director calls, saves, Stripe webhooks. API Gateway price not checked. |
| Saves and state | DynamoDB on-demand (or Aurora Postgres) | DynamoDB not re-priced this round; tiny at this scale (estimate). Aurora Serverless v2 minimum is about 44 a month | Saves are small documents per user and story, so DynamoDB fits. Use Aurora only if you want SQL analytics. |
| Auth | Cognito user pools | Free tier covers the first 10,000 monthly active users | Email and Google sign-in; store date of birth for the 18+ gate. |
| Director LLM | Bedrock on-demand | Nova Lite 0.06 in and 0.24 out per 1M tokens; Claude Haiku 5.5 0.10 in and 0.50 out (aggregator reading of the AWS Price List, read Dec 16, 2026) | Higgsfield is not an LLM, so a text model is still needed. Bedrock is simply where your credits pay for it. |
| Spend control | AWS Budgets | Monitoring is free; budgets include credits by default, so create them with credits excluded | Set alerts at 25, 50 and 75 percent of 10,000. |

> **Video delivery rules.:** Use H.264 MP4 at 720p, 5 seconds, about 2 Mbps or less (roughly 1.5 MB per clip, estimate) with a poster frame. Autoplay needs muted plus playsinline on iPhone Safari. Treat preload as a hint, not a guarantee: on node entry, fetch every clip the preset choices can reach before the player taps. If a clip is late, show the poster with a CSS camera drift instead of a spinner.

## 10K AWS budget: what the credits buy now

Image and video generation moved to Higgsfield, so AWS only pays for hosting, a tiny text call per turn and storage. The assumptions: a session is about 40 choices, one Director call per choice at about 3,000 input and 400 output tokens, and a player downloads about 50 to 100 MB of clips per session. All figures are estimates from the list prices above.

| Per unit | Nova Lite | Claude Haiku 5.5 (Activate credits only) |
| --- | --- | --- |
| One Director call (3,000 in, 400 out) | about 0.0003 dollars | about 0.0005 dollars |
| One session (40 calls) | about 0.01 dollars | about 0.02 dollars |
| One full playthrough (about 60 calls) | about 0.02 dollars | about 0.03 dollars |

| Monthly sessions | Est. monthly burn | How long 10K lasts | What binds first |
| --- | --- | --- | --- |
| 1,000 | about 20 to 40 dollars | 20 or more years | The credit expiry date (often 1 to 2 years) |
| 10,000 | about 150 to 250 dollars | about 40 to 65 months | The credit expiry date |
| 100,000 | about 1,500 to 2,500 dollars | about 4 to 6 months | Money; also Cognito past 10,000 users is not priced here |

Illustrative allocation of the 10K in USD (estimates). Most of it stays headroom:

- **Build and testing: Bedrock evals, staging (about 4 months):** ~400
- **Stories 1 to 3 live, up to 5,000 sessions a month (6 months):** ~700
- **Growth to 10,000 sessions a month (12 months):** ~2,400
- **Phase 2 generator experiments (LLM only):** ~1,000
- **Headroom for spikes, mistakes and a bigger crowd:** ~5,500

Honest summary: the 10K is more than this design can burn in its first year. Do not oversize the stack to use it. Spend time, not infrastructure. The real cash costs are Higgsfield generation fees, the writer and artist, a domain (Route 53 registration is not credit-eligible) and payment fees. AWS credits cannot pay Higgsfield.

| Trap | Cost | Fix |
| --- | --- | --- |
| Budgets that ignore the credit | Spend reads as 0 and alerts never fire | Create budgets with credits excluded. |
| Uncached or oversized video | Per-GB egress adds up | Long cache lifetimes, content-hashed file names, 720p, 5 s loops, a CloudFront flat-rate plan. |
| NAT Gateway in the VPC | about 33 a month each plus per-GB | Keep Lambda outside a VPC, or use endpoints; skip NAT. |
| Idle always-on database | Aurora 0.5 ACU is about 44 a month | Use DynamoDB for saves. |
| Marketplace-billed models on standard credits | Billed to your card | Default to Nova; use Claude only if Applicable products lists it. |
| Calling the Director for every click | Wasted calls | Preset choices route without it; only rewrite and free text call the model. |

## Phase 2: schema now, generator later

Every story is one JSON package validated by a JSON Schema. The player engine reads only packages. The Director reads only the node's allowed cases. Phase 1 packages are written by people; Phase 2 packages are written by a generator and reviewed. Nothing in the engine changes.

```json

```

| Yam piece | Your equivalent | Schema field |
| --- | --- | --- |
| World OS: prompt to setting and storyline | Story-package generator that outputs premise, locations, nodes and cases | premise, style, locations, nodes |
| Personality OS: memory, values, motivations | Character sheet plus short memory of the last 3 choices | characters wants, fears, secret, speech_examples; state |
| Game Engine: goals, consequences, endings | Deterministic case router, affinity, flags and ending conditions | cases effects, endings requires |
| Builder UI: cast, opening, structure, endings, art style, test play, publish | Internal authoring tool first, later a creator tool | The package itself is the form |

1. **Now: keep the package honest** — Write Stories 1 to 3 as packages from day one. Nothing is hard-coded in the player: IDs, clip names, endings and limits all come from the file.
2. **Version and validate** — A schema version field, a CI check that every case ID, clip ID and goto resolves, and a reachability test for each ending.
3. **Reusable asset library** — Key reaction clips by character archetype and mood tag, not by story. A generated story can then reuse existing loops, and only new characters need Higgsfield work.
4. **Generator pass 1: text only** — An LLM turns a prompt into a package draft (premise, cast, nodes, cases) with slots for clips. A human fills in or picks assets. This is the cheapest meaningful step.
5. **Generator pass 2: assets** — Auto-generate stills and clips through the Higgsfield API, with review. Check the API terms on end-user flow-down, age checks and that partner models may not get discounts before you expose it to users.

## Risks and guardrails

> **Hard rule.:** Every character is a clearly stated adult (21 or older) in the character sheet, the prompt, the art and the story. No school settings. Anime faces read young, so approve each still against the sheet. Higgsfield bars lewd depictions of minors, including synthetic ones.

| Risk | What is known | Guardrail |
| --- | --- | --- |
| Higgsfield content filters | Filters decide, per model, what passes; a blocked clip shows NSFW and is mostly refunded. No adult-content allowance found; bypassing filters is a breach. | Run a prompt bank in week 1. Keep clothed, romantic and implied rather than explicit. If a model flags, switch models, not tricks. |
| Going NSFW later | Higgsfield, Claude on Bedrock and Stripe all push against sexual content. | Plan a separate generator, LLM and payment path with legal review. Do not design the current stack around it. |
| Character consistency | Soul ID may drift on extreme angles or style changes; image-to-video can drift from the start frame. | Short clips, one start still per clip, approved shot list, no complex two-person physical shots at first. |
| Video latency on web | Preload is a hint; iPhone needs muted plus playsinline to autoplay. | Preload all reachable clips on node entry, posters, small 720p files, CSS fallback motion, and test on mid-range phones over 4G. |
| Director misbehaving | LLMs can pick odd cases or write unsafe lines. | Allowed-ID list, clamped deltas, word limits, blocklist, moderation on free text, fallback lines. Bedrock Guardrails has an optional Sexual filter. |
| Payments and rules | Stripe prohibits sexual-gratification content and reviews each business; Yam's own app is rated 18+ on the App Store for mature and suggestive themes. | Keep copy and product story-entertainment, add a date-of-birth 18+ gate, keep a backup processor in mind. State rules on companion chatbots were not re-researched. |
| IP and likeness | Yam's fandom catalog is not evidence of licenses. Higgsfield bars impersonation and infringing content. | Original characters only. No real-person likenesses. |
| Tool dependence | Higgsfield prices, models and filters change; output links last about 7 days. | Store every asset and prompt; keep one fallback video model. |
| Credit type | Standard promo credits exclude Marketplace; Activate covers Bedrock third-party models. | Check Billing, Credits, Applicable products on day one; default to Nova. |

## Plan and week one

1. Day 1: open Billing, Credits and screenshot the credit type, applicable products and expiry. Create Budgets with credits excluded.
2. Day 1: confirm which Higgsfield plan or API balance exists and its credit count.
3. Day 1 to 2: pilot one character: 20 or more consistent stills, train Soul ID, generate 3 clips from approved start frames, and run 15 romantic-but-safe prompts to see what the filters allow.
4. Day 2: choose the Story 1 premise and write the one-page bible: 3 adult characters, 5 chapters, 4 endings, tone rules.
5. Day 3 to 5: schema v0, player shell with one slide, a video layer that preloads, and a stubbed Director returning canned JSON.
6. End of week 1: a 3-minute demo: one scene, one choice, a typed action, a clip plays, affinity moves.

| Question for Shauraya | Why it matters |
| --- | --- |
| Who is the audience: women like Yam, men like Summertime Saga, or both? | It sets premise, character mix and the art style to test. |
| Which Higgsfield plan or API balance do you have? | Sets how many clips you can make this month. |
| What kind of AWS credit is it, and when does it expire? | Decides whether Claude is usable and how fast to spend. |
| Who writes and who approves art? | Writing and clip QA are the biggest line items. |
| How do you want to charge: episodes, passes or a subscription? | Episode and Yam both show currencies for skips and extras. |

## Sources

- [Yam on Y Combinator](https://www.ycombinator.com/companies/yam)
- [Launch YC: Yam](https://www.ycombinator.com/launches/Wsv-yam-ai-powered-romance-simulation-games-for-women)
- [Yam: make your first Story](https://www.hiyam.ai/guide/make-a-story)
- [Yam FAQ](https://www.hiyam.ai/faq)
- [Yam pricing](https://www.hiyam.ai/pricing)
- [Yam on the App Store](https://apps.apple.com/us/app/yam-dating-sim-games/id6826968526)
- [Yam turns romance games into worlds players can help write](https://fondo.com/blog/yam-romance-simulation-player-created-worlds)
- [Summertime Saga](https://darkcookie12.itch.io/summertime-saga)
- [Episode: passes and gems](https://pocketgems-support.helpshift.com/hc/en/4-episode/faq/99-what-are-the-passes-in-episode/)
- [Higgsfield pricing](https://higgsfield.ai/pricing.md)
- [Higgsfield pricing explained](https://higgsfield.ai/blog/higgsfield-pricing-explained)
- [Who owns your Higgsfield generations](https://higgsfield.ai/creator-hub/help-center/account/who-owns-my-generations-and-can-i-use-them-commercially)
- [Higgsfield Terms of Use](https://higgsfield.ai/terms-of-use-agreement)
- [Higgsfield API Terms](https://open.higgsfield.ai/terms-of-service)
- [Higgsfield Trust and safety](https://higgsfield.ai/trust)
- [Why content gets flagged as NSFW](https://higgsfield.ai/creator-hub/help-center/troubleshooting/content-flagged-as-nsfw)
- [Higgsfield API docs](https://docs.higgsfield.ai/)
- [Seedance 2.0 image to video](https://docs.higgsfield.ai/docs/models/seedance-2/image-to-video)
- [Soul ID create character](https://docs.higgsfield.ai/docs/models/soul-id/create-character)
- [Soul ID how-to](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-create-and-use-a-soul-id-character)
- [CloudFront pricing](https://aws.amazon.com/cloudfront/pricing/)
- [Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)
- [AWS credits terms](https://aws.amazon.com/awscredits/)
- [AWS Activate terms](https://aws.amazon.com/activate/terms/)
- [Cognito pricing](https://aws.amazon.com/cognito/pricing/)
- [Aurora pricing](https://aws.amazon.com/rds/aurora/pricing/)
- [AWS Budgets CostTypes](https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_CostTypes.html)
- [Stripe restricted businesses](https://stripe.com/legal/restricted-businesses)
- [New video policies for iOS](https://webkit.org/blog/6784/new-video-policies-for-ios/)
