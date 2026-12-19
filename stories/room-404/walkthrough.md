# Room 404: story walkthrough (with audit fixes)

Planning document, Dec 18, 2026. Sources: the Room 404 blueprint (22 scenes, 7 set pieces, 8 flags, 6 endings), the audit and production plan (fixes), the Lantern Night schema, the v2 anime portraits and the Claude Design UI.

**Format.** A vertical (9:16) playable drama in the Claude Design player: a 9:16 clip or still fills the capsule, dialogue sits over it, and the player offers 3 replies plus a typed move. Reply tones in the UI are **Banter** (blueprint "Normal"), **Sweet** ("Romantic") and **Bold** ("Suggestive"). Two meters, **Connection** (peach) and **Tension** (lilac), steer the ending.

**Direction (cofounder's chat).** Pre-make the openings, characters, locations and key beats. Branches reconverge at key plot events: here all three Act 3 paths meet at the hotel bar in Scene 15.

## Audit fixes applied

| Fix | How it is applied here |
|---|---|
| Ending resolver dead zones (31.7%) and phantom rattled_hana | 3-gate resolver: Gate A at Scene 20 (E4), Gate B at Scene 21 (E2), Gate C at Scene 22 (E1/E2/E3/E5/E6 in priority order). rattled_hana deleted. |
| lies_caught missing | New counter lies_caught (0-3), +1 on an overplayed lie in Scene 4, Scene 11 or Scene 15. |
| Stat inflation from scene baseline shifts | Every scene baseline is 0. Only choices move stats. Bands: Banter T+1..2 C+2..3; Sweet T+2..3 C+5..7; Bold T+6..8 C+0..2; safe/dodge T-3..4 C+0; cocky/overplay T+2 C-5. Start T 5, C 5. |
| Borrowed shirt worn outdoors | Look B (ivory shirt) only inside Room 404: Scenes 9, 10, 10B, 17, 18, 19. Outdoors and in public she wears Look A (coat). Library, games room and bar: Look C. Rooftop: Look C2 (dark knit dress). The shirt returns as a carry-on callback in Act 4. |
| Washroom payback missing on Paths B and C | The payback beat moves to Scene 17 (blackout), so every path gets it. Path A keeps an extra rooftop tease. |
| Two branch points (S12 and S13) | S11 and S12 merge into one branch hub at breakfast. The snow walk (S13) is no longer a choice point. |
| Washroom realism | The knocking radiator drowns out the shower; she calls for a towel thinking the latch caught. |
| Act 2 morning drag | New Scene 10B "Foggy Mirror Morning-After" uses the slot freed by the merge. |
| No foreshadowing of Hana's secret | S2: NRT luggage tag and two huge bags. S6: missed call "Mom (Hardware Store)" flipped face-down. S7: her "lie" is "I have a return ticket for next month." |
| Theo arrives too late | 10-second Theo cameo in Scene 4 by the lobby fireplace. |
| Act 4 drag | Scene 19 opens on her lock screen "Scheduled send: 9:00 AM - Mom". Scenes 20 and 21 are live early-exit gates. |
| Scene count | Still 22 scenes: S12 is absorbed into S11, and 10B is added. The snow walk keeps its number 13. |

## Cast and locked looks
- **Hana Sato, 23**, field recordist. Look A (hana-airport.png: charcoal coat, oatmeal scarf, recorder strap). Look B (hana-room404.png: borrowed ivory shirt, hair clipped up). Look C: black mock-neck and wool skirt, coat off. Look C2: dark knit dress at the rooftop pool. Towel look only in Scene 8.
- **Theo Lindqvist, 26**, the foil (theo.png): camel overcoat, charcoal turtleneck.
- **Odile Ferreira, 44**, night concierge (odile.png): plum-black blazer, tortoiseshell glasses.
- **Ruben Castillo, 35**, bartender (ruben.png): slate shirt, apron, brass bell.
- The player is first person and never shown.

## Flags
washroom_reaction (respectful / deflected / lingered, S8); pillow_wall_status (up / fell / never_built, S10); borrowed_shirt (S9); odile_ally (S4, S11, S20); branch_path (A / B / C, S11 hub); theo_challenged (ignored / handled / escalated, S14C, S15); bar_kiss_bluff (none / cheek / kissed / failed, S15); learned_real_secret (S17 or S18); stand_off_answer (honest / all_in / heat / dodge, S18); lies_caught 0-3 (S4, S11, S15); helpers noticed_ticket_lie (S7), ruben_hint (S16), fireside_confided (S14B).

**Secret rule.** learned_real_secret turns true if Connection is 55 or more when the player asks about the bags or voicemail in S17, or answers honestly or all-in in S18. The threshold drops to 50 if noticed_ticket_lie, ruben_hint or fireside_confided is set.


## Act 1: Gate 12 and the Lie (Friday night)

### Scene 1: Last Seat at the Bar
- **Where:** Airport lounge bar, Friday ~9 PM. Airport lounge bar: curved brass-and-walnut bar, pendant lamps, floor-to-ceiling tarmac windows with a parked airliner, jet bridge and snowplows; departures board overhead.
- **Characters / look:** Hana. Hana Look A
- **What happens:** You come back from the restroom queue to find Hana on your stool, your pretzel half eaten, your drink ordered wrong on purpose. She rates your small talk 4 out of 10 and asks for a retake.
- **Shown as:** Existing clip as the opening beat, then a still for the dialogue. Assets: V01 + ST01.
- **Choices:**
  - *Banter (normal)*: "That's my pretzel too. I'm not leaving without a lawyer or a refund." -> **T+2, C+3**. Reply: "A lawyer. Cute. Sit. You get half the stool and none of the pretzel."
  - *Sweet (romantic)*: "Keep the stool. I'll stand if you tell me what you're drinking to." -> **T+1, C+6**. Reply: "Cancelled flights. And a person who might be interesting. Jury's still out."
  - *Bold (suggestive)*: "You could just ask me to share. Closer is warmer." -> **T+7, C+1**. Reply: "Closer. Okay. Eight inches. Don't make it weird, I can see your face."
- **Next:** s02

### Scene 2: Cancelled
- **Where:** Gate 12, ~9:40 PM. Gate 12 boarding area: rows of steel-and-leather gate seats, podium with a red CANCELLED board, jet-bridge door, snow blasting the glass wall, crowds rushing past.
- **Characters / look:** Hana. Hana Look A
- **What happens:** Every screen flips red. Whiteout. Two hundred people rush one desk; Hana stays seated, recording the noise. She holds the recorder up to your face: say something true, the room is loud enough to hide it. FORESHADOW 1: a red-and-white NRT (Tokyo Narita) luggage tag on her bag, and two huge suitcases for a 'quick gig'.
- **Shown as:** Still. Existing keyframe s1-openai (Hana at Gate 12, plane and sign behind) fits. Assets: ST02.
- **Fix / note:** Foreshadowing fix: NRT tag + two giant bags.
- **Choices:**
  - *Banter (normal)*: "True thing: I've been cancelled on by three airlines and one ex. Tonight makes four." -> **T+1, C+3**. Reply: "Four. You're collecting them." She taps the recorder. "Saved."
  - *Sweet (romantic)*: "True thing: I'm glad the one person still sitting down is you." -> **T+2, C+6**. Reply: She looks at the recorder, then at you. "...That's going in the good folder."
  - *Bold (suggestive)*: "True thing: I noticed you before the flight got cancelled." -> **T+6, C+1**. Reply: "Bold, for a man whose pretzel I stole." She doesn't move the recorder away.
- **Next:** s03

### Scene 3: Tell Them We're Together
- **Where:** Airline service desk, ~10:15 PM. Airline rebooking desk: long counter with monitors, velvet queue ropes, a stack of hotel voucher envelopes, stranded passengers pressed at the counter, departure wall behind.
- **Characters / look:** Hana, airline agent (background). Hana Look A
- **What happens:** Only partner vouchers get the last hotel beds; solo travellers get cots at the gate. Hana grabs your sleeve: "Babe, tell the nice lady what we promised each other." Set piece: fake-couple commitment.
- **Shown as:** Still. Assets: ST03.
- **Choices:**
  - *Banter (normal)*: "We promised never to book the last flight of the night. Again." -> **T+2, C+2**. Reply: "Again. Good. He's improvising. I love him, apparently."
  - *Sweet (romantic)*: "That we'd go anywhere as long as it's the same room." -> **T+3, C+6**. Reply: She quietly lets go of your sleeve and takes your hand, like she checked it twice.
  - *Bold (suggestive)*: "That I'd stop teasing you in public. Obviously I lied." -> **T+7**. Reply: Her smile stays and her grip does not. "Later. You'll pay for that later."
- **Next:** s04

### Scene 4: The Check-In Whisper
- **Where:** Hotel lobby front desk, 11:40 PM. Boutique mountain-hotel lobby: dark carved reception desk, brass banker lamp, tall mirror behind the counter, stone fireplace lounge to one side, snow at the revolving door, brass keys on hooks.
- **Characters / look:** Hana, Odile, Theo (10-second cameo). Hana Look A; Odile plum-black blazer; Theo camel overcoat
- **What happens:** Odile asks how long you've been married; Hana answers with a different year than you do. Hana leans in, lips almost at your ear, while Odile watches in the mirror. One key card slides across: "Enjoy the honeymoon." THEO CAMEO: by the lobby fireplace Theo clocks Hana, raises his whiskey glass with a faint smirk and heads upstairs.
- **Shown as:** Video: SP1 Check-In Whisper (shared hero clip). Theo cameo as an insert still. Assets: V02 + ST04 + ST04T.
- **Fix / note:** Theo cameo fix; lies_caught +1 on overplay; odile_ally if you ask Odile.
- **Choices:**
  - *Banter (normal)*: Invent an anniversary date on the spot and say it like a vow. -> **T+2, C+2**. Reply: Hana mouths the date back at you so she won't forget it. Odile writes it down. Of course she does.
  - *Sweet (romantic)*: Let her answer for both of you and slide your hand over hers on the desk. -> **T+2, C+6**. Reply: She answers perfectly, and doesn't move her hand.
  - *Banter (ally)*: Ask Odile how she knew it was the honeymoon suite. Be charming to the concierge. -> **T+1, C+3, odile_ally = true**. Reply: Odile's mouth twitches. "I know everything, dear. But I like that you asked."
  - *Bold (cocky / overplay)*: Squeeze her hand and talk over her with a louder, better lie. -> **T+2, C-5, lies_caught +1**. Reply: The years don't match. Odile's pen pauses. Hana's smile goes very still.
- **Next:** s05

### Scene 5: Door Shuts
- **Where:** Room 404, ~12:10 AM. Room 404 at night: one king bed, knocking cast-iron radiator, frosted window, brass lamp, and a bathroom door whose latch clearly has a history.
- **Characters / look:** Hana. Hana Look A (coat off, scarf on the chair)
- **What happens:** The door shuts. She presses record: room tone, forty seconds. Forty seconds of silence has never been this loud. She points out the bathroom latch: "That thing sticks. Knock first."
- **Shown as:** Existing room establishing clip/keyframe, then a still of Hana in the room holding the recorder. Assets: V00 + ST05.
- **Fix / note:** Scene 5 plants the faulty latch.
- **Choices:**
  - *Banter (normal)*: "Should I be quiet, or is talking part of the room tone?" -> **T+1, C+3**. Reply: "Talking is part of it. Everyone talks in rooms. That's the point."
  - *Sweet (romantic)*: Sit on the floor by the radiator and just listen with her. -> **T+2, C+5**. Reply: She slides the recorder a little closer to you. The forty seconds run long.
  - *Bold (suggestive)*: "One bed. Want to negotiate, or flip for it?" -> **T+7, C+1**. Reply: "Negotiate. I'm very good at negotiating." She pats the bed like a chessboard.
- **Next:** s06


## Act 2: Ground Rules and the Morning After (late Friday to Saturday morning)

### Scene 6: Ground Rules
- **Where:** Room 404, ~12:30 AM. Room 404, lamp-lit: hotel stationery and pen on the bedspread, her phone buzzing on the nightstand.
- **Characters / look:** Hana. Hana Look A (coat off, mock-neck)
- **What happens:** One bed, three rules each. She writes hers on hotel stationery and signs it. Rule 3 is crossed out and you can't read what it said. FORESHADOW 2: her phone lights up with 'Mom (Hardware Store)'; she flips it face-down without reading.
- **Shown as:** Still. Assets: ST06.
- **Fix / note:** Foreshadowing fix: Mom (Hardware Store) call.
- **Choices:**
  - *Banter (normal)*: Add a rule of your own: "No stealing pretzels after midnight." -> **T+1, C+3**. Reply: "That's not a rule, that's a grudge." She signs anyway.
  - *Sweet (romantic)*: "Your rules. I'll follow them. Even the crossed-out one." -> **T+2, C+6**. Reply: She glances at the crossed-out line. "Especially not that one."
  - *Bold (suggestive)*: "Rule four: whoever crosses the middle first makes breakfast." -> **T+7, C+1**. Reply: "Bold of you to assume you'll lose on purpose."
- **Next:** s07

### Scene 7: Two Truths and a Lie
- **Where:** Room 404 floor, minibar picnic, ~1:15 AM. Room 404 floor between the bed and the radiator: minibar snacks on a room-service tray, two glasses, lamp glow on the carpet.
- **Characters / look:** Hana. Hana Look A (coat off, mock-neck)
- **What happens:** A game she's too good at. You learn her tell; she learns yours. FORESHADOW 3: her quiet third statement, "I have a return ticket for next month," is the one she plays off as the lie.
- **Shown as:** Still. Assets: ST07.
- **Fix / note:** Foreshadowing fix: the return-ticket lie. Noticing it sets noticed_ticket_lie.
- **Choices:**
  - *Banter (observant)*: "Your lie was the return ticket. You touched your ear cuff." -> **T+1, C+3, noticed_ticket_lie = true**. Reply: "...Lucky guess." She doesn't meet your eyes.
  - *Sweet (romantic)*: "I told the agent we met a year ago. Part of me wishes we had." -> **T+3, C+7**. Reply: She laughs too loudly, then stops. "You didn't have to make that one easy."
  - *Bold (suggestive)*: "Truth: I noticed your mouth before your name. Lie: I've stopped." -> **T+8, C+2**. Reply: "...Lie. Obviously the lie." She turns the recorder off. "Not the second one. The first."
  - *Banter (normal)*: "I've never been on a flight I wasn't nervous about. That one's true. Your turn." -> **T+1, C+5**. Reply: "Nervous flyer, brave liar. That's a very specific pairing."
- **Next:** s08

### Scene 8: Steam
- **Where:** Room 404 bathroom door, late Friday ~2 AM. Room 404 bathroom seen from the doorway: dark wood door ajar, frosted-glass shower, fogged brass-framed mirror, warm sconces, steam pouring out. No bedroom window.
- **Characters / look:** Hana. Hana towel look
- **What happens:** The radiator is knocking so loudly it drowns out the shower. She calls through the door for a towel, thinking the sticking latch caught. You push; the door gives. Backlit steam, towel, one second that lasts a week.
- **Shown as:** Video: SP2 Washroom Barge-In (shared hero clip). Keyframe exists (s2-openai). Optional reaction stills. Assets: V03 + ST08.
- **Fix / note:** Washroom realism fix applied.
- **Choices:**
  - *Banter (respectful)*: Back out, eyes on the ceiling, apologise through the door. -> **T+1, C+6, washroom_reaction = respectful**. Reply: "Knock. Like a person." Then, very quietly: "...Thank you."
  - *Banter (joke)*: Crack a joke and retreat with a bad pun. -> **T+2, C+3, washroom_reaction = deflected**. Reply: Through the door: "Do not narrate. Do not narrate." A pillow flies when she comes out.
  - *Bold (lingered)*: Hold the look a beat too long before you look away. -> **T+8, C-2, washroom_reaction = lingered**. Reply: "Eyes. Up." Her voice shakes.
- **Next:** s09

### Scene 9: The Zipper
- **Where:** Room 404, ~2:30 AM. Room 404 by the wardrobe: her snow-soaked jacket, your open suitcase, the ivory shirt on top.
- **Characters / look:** Hana. Starts in the wet jacket; ends in Look B (borrowed shirt)
- **What happens:** Back from the ice machine with a soaked jacket, the zipper jammed and her fingers frozen. Your oversized shirt is the only dry thing in the room. She comes out in it, sleeves over her hands: "Do not comment."
- **Shown as:** Video: SP3 Stuck Zipper & Borrowed Shirt (shared hero clip). Assets: V04.
- **Fix / note:** borrowed_shirt set on every branch. Look B only inside Room 404 (wardrobe fix).
- **Choices:**
  - *Banter (normal)*: "Let me hold the bottom. You work the pull. Two-person job." -> **T+2, C+3, borrowed_shirt = true**. Reply: "Teamwork. Gross. Fine. Left a little. No, my left."
  - *Sweet (romantic)*: "Take the shirt. It's clean, and it's the warmest thing I own." -> **T+3, C+7, borrowed_shirt = true**. Reply: She takes it and looks at the label too long. "Thank you," in a voice you haven't heard yet.
  - *Bold (suggestive)*: "I can look away, or I can help. You pick, but pick fast." -> **T+8, C-1, borrowed_shirt = true**. Reply: "Eyes on the window. Count to thirty. If you cheat I'll know. I'll hear it."
- **Next:** s10

### Scene 10: Pillow Wall
- **Where:** Room 404, 3 AM to dawn. Room 404: a line of pillows down the middle of the king bed at night; at dawn the pillow is on the floor and cobalt snowlight lies across the sheets.
- **Characters / look:** Hana. Hana Look B
- **What happens:** You build the wall together. You wake up with it on the floor and no memory of who moved it. Her feet are on your side. She is awake, and not moving them.
- **Shown as:** Still (dawn, pillow on the floor). Existing Look B room clip can open the scene. Assets: ST10 + V00B.
- **Choices:**
  - *Banter (safe)*: Rebuild the wall properly, pillow by pillow, and wish her goodnight. -> **T-3, C+2, pillow_wall_status = up**. Reply: "Thank you. Very... architectural." She is asleep in a minute. You are not.
  - *Sweet (romantic)*: Leave it where it fell. "Whoever moved it can confess at breakfast." -> **T+3, C+6, pillow_wall_status = fell**. Reply: "Wasn't me." Her feet stay exactly where they are.
  - *Bold (suggestive)*: "Forget the wall. It's a terrible wall. No structural integrity." -> **T+7, C+1, pillow_wall_status = never_built**. Reply: She considers the ceiling. "...Structurally, you're not wrong."
- **Next:** s10b

### Scene 10B: Foggy Mirror Morning-After
- **Where:** Room 404 bathroom, Saturday ~8 AM. Room 404 bathroom in morning light: mirror half fogged, two toothbrushes, the stuck latch propped with a slipper, snow bright through the small frosted bathroom window.
- **Characters / look:** Hana. Hana Look B
- **What happens:** NEW SCENE (audit fix; fills the slot freed by merging S11+S12). You fight over the sink. Callback to the steam: she taps the latch and says "Knock. Like a person," or "Eyes up," depending on Scene 8.
- **Shown as:** Still. Assets: ST10B.
- **Fix / note:** New scene from the audit.
- **Choices:**
  - *Banter (normal)*: Offer her the sink first, then steal her toothpaste. -> **T+1, C+3**. Reply: "Thief. Pretzel thief's apprentice." She bumps you with her hip to reach the tap.
  - *Sweet (romantic)*: Draw a tiny sun in the fog on the mirror and leave it for her. -> **T+2, C+6**. Reply: She looks at it, then draws a second one beside it.
  - *Bold (suggestive)*: "You look good in the morning. That's not a line, it's a complaint." -> **T+6, C+1**. Reply: "Complain quieter. I'm brushing." She is smiling around the toothbrush.
- **Next:** s11

### Scene 11: Breakfast & Odile's Trap (Branch Hub)
- **Where:** Hotel breakfast room, Saturday ~9 AM. Hotel breakfast room: long communal tables, copper coffee urns, pastry baskets, tall windows onto snow-buried pines (clearly not the airport window), Odile moving between tables with a leather ledger.
- **Characters / look:** Hana, Odile. Hana Look A, coat on; if borrowed_shirt, the ivory shirt sleeves peek out under her cuffs
- **What happens:** MERGED S11+S12 (audit fix): flights are pushed to Sunday. Odile sets down a honeymoon basket 'for the happy couple' and the 2 PM Couples' Itinerary: fireside hour, rooftop soak, a table at the bar. Hana hides your shirt sleeves under her coat. This is the single branch hub: pick how you play the couple.
- **Shown as:** Still: breakfast room with the itinerary card on the table. Assets: ST11.
- **Fix / note:** Single branch hub (audit fix).
- **Choices:**
  - *Bold*: "Rooftop soak. Let's give them a show." -> **T+3, C+1, branch_path = A** -> s13a. Reply: "A show. Fine. But if there's steam, I'm blaming you."
  - *Sweet*: "Fireside hour. Somewhere quiet, just us." -> **T+1, C+4, branch_path = B** -> s13b. Reply: "Quiet. Okay. I can do quiet. Probably."
  - *Banter*: "The bar. And if Theo's there, let him watch." -> **T+2, C+2, branch_path = C** -> s13c. Reply: "Theo," she says flatly. "Of course you noticed Theo."
  - *Banter (ally, optional)*: Thank Odile for the basket and ask which part of the itinerary she'd pick. -> **T+1, C+2, odile_ally = true** (optional beat before the path pick; then choose a path). Reply: "The fireside, dear. But nobody ever picks the fireside."
  - *Bold (cocky / overplay, optional)*: Introduce Hana to the next table as your wife and get her surname wrong. -> **T+2, C-5, lies_caught +1** (optional lie before the path pick; then choose a path). Reply: The table smiles. Hana does not. Odile writes something in the ledger.


## Act 3: Playing the Couple (Saturday afternoon to 2 AM)

**Branch structure.** The hub (Scene 11, breakfast) sends the player down Path A (rooftop), B (library fireside) or C (Theo's games room). Each path has its own snow-walk beat (13A/B/C, same art) and its own Scene 14. At **9:45 PM** every path gets the same convergence cue (the bar bell rings, Theo heads to the bar), and all three **reconverge at Scene 15, the hotel bar, 10:15 PM**, carrying different flags.

### Scene 13A: Snow Walk to the Rooftop
- **Where:** Covered hotel walkway and snowy terrace, Saturday ~2 PM. Covered wooden walkway along the hotel's snowy terrace: snow-laden pines, warm string lights, breath fogging, the mountain dropping away beyond the railing.
- **Characters / look:** Hana, Theo (watching from a terrace window). Hana Look A (coat, scarf, one pair of gloves between you). Not the borrowed shirt (wardrobe fix).
- **What happens:** Forty metres of snow, one pair of gloves between you. You head up the glass stairwell toward the roof. Theo is already watching from a terrace window.
- **Shown as:** Still (one shared snow-walk still reused on all paths). Assets: ST13.
- **Fix / note:** Snow walk is no longer a branch point (audit fix).
- **Choices:**
  - *Banter (normal)*: Race her to the door. -> **T+1, C+3**. Reply: She wins, then pretends she wasn't racing.
  - *Sweet (romantic)*: Give her both gloves and take her cold hand instead. -> **T+2, C+6**. Reply: She lets you. For forty metres, nobody says anything.
  - *Bold (suggestive)*: Pull her into the sheltered doorway out of the wind, close. -> **T+7, C+1**. Reply: "Wind's that way," she says, not moving.
- **Next:** s14a

### Scene 13B: Snow Walk to the Library
- **Where:** Covered hotel walkway and snowy terrace, Saturday ~2 PM. Covered wooden walkway along the hotel's snowy terrace: snow-laden pines, warm string lights, breath fogging, the mountain dropping away beyond the railing.
- **Characters / look:** Hana, Theo (watching from a terrace window). Hana Look A (coat, scarf, one pair of gloves between you). Not the borrowed shirt (wardrobe fix).
- **What happens:** Forty metres of snow, one pair of gloves between you. You head along the book-lined corridor toward the library. Theo is already watching from a terrace window.
- **Shown as:** Still (one shared snow-walk still reused on all paths). Assets: ST13.
- **Fix / note:** Snow walk is no longer a branch point (audit fix).
- **Choices:**
  - *Banter (normal)*: Race her to the door. -> **T+1, C+3**. Reply: She wins, then pretends she wasn't racing.
  - *Sweet (romantic)*: Give her both gloves and take her cold hand instead. -> **T+2, C+6**. Reply: She lets you. For forty metres, nobody says anything.
  - *Bold (suggestive)*: Pull her into the sheltered doorway out of the wind, close. -> **T+7, C+1**. Reply: "Wind's that way," she says, not moving.
- **Next:** s14b

### Scene 13C: Snow Walk to the Games Room
- **Where:** Covered hotel walkway and snowy terrace, Saturday ~2 PM. Covered wooden walkway along the hotel's snowy terrace: snow-laden pines, warm string lights, breath fogging, the mountain dropping away beyond the railing.
- **Characters / look:** Hana, Theo (watching from a terrace window). Hana Look A (coat, scarf, one pair of gloves between you). Not the borrowed shirt (wardrobe fix).
- **What happens:** Forty metres of snow, one pair of gloves between you. You head past the fireplace lounge toward the games room. Theo is already watching from a terrace window.
- **Shown as:** Still (one shared snow-walk still reused on all paths). Assets: ST13.
- **Fix / note:** Snow walk is no longer a branch point (audit fix).
- **Choices:**
  - *Banter (normal)*: Race her to the door. -> **T+1, C+3**. Reply: She wins, then pretends she wasn't racing.
  - *Sweet (romantic)*: Give her both gloves and take her cold hand instead. -> **T+2, C+6**. Reply: She lets you. For forty metres, nobody says anything.
  - *Bold (suggestive)*: Pull her into the sheltered doorway out of the wind, close. -> **T+7, C+1**. Reply: "Wind's that way," she says, not moving.
- **Next:** s14c

### Scene 14A: Rooftop Heat (Path A)
- **Where:** Heated rooftop pool, Saturday ~4 PM to 9:45 PM. Rooftop heated pool in the snow: steaming turquoise water, snow on cedar loungers, lamps with golden halos, glass wind screens, mountains in whiteout.
- **Characters / look:** Hana. Hana Look C2 (dark knit dress, bare feet in the water)
- **What happens:** Snow falling into steam. Hana sits on the pool edge with her feet in the water, dress still on. If washroom_reaction is lingered she adds a rooftop tease ("Eyes up, pool boy"); the main payback now lives in Scene 17 for every path. At 9:45 PM the hotel bell rings below and Theo heads for the bar: the shared convergence cue.
- **Shown as:** Video: SP4A Rooftop Snow-Steam, branch-specific, 480p. Assets: V05A.
- **Choices:**
  - *Banter (normal)*: "No joke. The snow's actually kind of quiet. Listen." -> **T+2, C+3**. Reply: "Huh. That's the best room tone I've heard in months."
  - *Sweet (romantic)*: "I wasn't going to joke. I was going to say I'm glad it was your sleeve." -> **T+3, C+6**. Reply: She looks at the water for five whole seconds. "Okay. That was a good one."
  - *Bold (suggestive)*: "Your feet in the water, steam on your shoulders. Yeah, I'm building something." -> **T+8, C+1, rooftop_tease = true**. Reply: She leans back on both hands. "Then build slowly."
- **Next:** s15

### Scene 14B: Fireside Quiet (Path B)
- **Where:** Hotel library, Saturday ~4 PM to 9:45 PM. Hotel library: floor-to-ceiling bookshelves, stone fireplace, two worn leather armchairs, a chessboard nobody plays, green-shaded reading lamps.
- **Characters / look:** Hana. Hana Look C (coat off)
- **What happens:** Fireside, with a chessboard no one plays. She reads the spines aloud and makes you guess which books she's lying about. This is the connection path. At 9:45 PM the fire pops and the bar bell rings downstairs: the shared convergence cue.
- **Shown as:** Video: SP4B Fireside, branch-specific, 480p (quiet path; can stay a still if credits are tight). Assets: V05B.
- **Choices:**
  - *Banter (normal)*: Play a terrible chess opening on purpose. -> **T+1, C+3**. Reply: "That's not an opening, that's a cry for help."
  - *Sweet (romantic)*: Ask what she records when nobody's listening. -> **T+2, C+7, fireside_confided = true**. Reply: She tells you. It's small, and true.
  - *Bold (suggestive)*: Move your chair until the arms touch. -> **T+7, C+1**. Reply: She doesn't move hers away.
- **Next:** s15

### Scene 14C: Theo's Corner (Path C)
- **Where:** Hotel games room, Saturday ~4 PM to 9:45 PM. Hotel games room: billiard table under a green lamp, dartboard, leather banquette, drinks trolley, snow at the windows.
- **Characters / look:** Hana, Theo. Hana Look C; Theo charcoal turtleneck, camel coat over his shoulders
- **What happens:** Theo corners you at the billiard table and tests the story: where did you meet, what's her coffee order. At 9:45 PM he racks his cue and says he'll see you at the bar: the shared convergence cue.
- **Shown as:** Video: SP4C Theo's Corner, branch-specific, 480p. Assets: V05C.
- **Choices:**
  - *Banter (handled)*: Answer calmly and turn his questions back on him. -> **T+1, C+3, theo_challenged = handled**. Reply: Theo smiles thinly. "Well played."
  - *Sweet (romantic)*: Let Hana answer and back her up without missing a beat. -> **T+2, C+6, theo_challenged = handled**. Reply: You finish each other's sentences. Correctly, for once.
  - *Bold (escalated)*: Square up to Theo: "Ask her yourself. Or don't." -> **T+4, C-3, theo_challenged = escalated**. Reply: Theo raises his glass. "Oh, I will. At the bar."
- **Next:** s15

### Scene 15: The Bar Jealousy Bluff
- **Where:** Hotel bar, 10:15 PM. Hotel bar at night: bottle shelves glowing amber, candles, coupe glasses, Ruben's brass service bell on the counter, snow on the windows.
- **Characters / look:** Hana, Theo, Ruben. Hana Look C; Theo turtleneck; Ruben slate shirt and apron
- **What happens:** All three paths arrive. Theo says loudly that he'd love to buy 'the single lady' a drink: Hana has been single since last spring. Ruben puts a bell on the counter. Whoever speaks first loses.
- **Shown as:** Video: SP5 Bar Jealousy Bluff (shared hero clip). Existing Theo bar clip as a Theo insert. Assets: V06 + V06T.
- **Choices:**
  - *Banter (handled)*: "She's with me. Next round's on me too, Theo. Good to see you." -> **T+2, C+3, bar_kiss_bluff = none, theo_challenged = handled**. Reply: Calm, boring, convincing. Theo frowns. That's a win.
  - *Sweet (romantic)*: Tuck her hair back and kiss her cheek: "She's not single. She's mine to worry about." -> **T+3, C+6, bar_kiss_bluff = cheek**. Reply: She forgets the audience and bites her lip on the wrong side.
  - *Bold (suggestive)*: "Kiss for the room, or kiss for me?" She grabs your collar and kisses you. -> **T+8, C+1, bar_kiss_bluff = kissed**. Reply: The camera cuts to Ruben, who is definitely not watching.
  - *Bold (cocky / overplay)*: Dare Theo to prove it and overplay the story. The details don't match. -> **T+2, C-5, bar_kiss_bluff = failed, lies_caught +1**. Reply: Theo laughs. "Which year did you meet again?" The bar goes quiet.
- **Next:** s16

### Scene 16: Last Call
- **Where:** Hotel bar, 11 PM. Hotel bar emptying out: two glasses of water set down in perfect symmetry, candles low, chairs up on tables at the far end.
- **Characters / look:** Ruben, then Hana. Hana Look C; Ruben apron
- **What happens:** Hana steps out to the restroom. Ruben pours two waters and one hard truth: "She watched the door the entire time you were gone." She comes back and asks: if we didn't have to pretend, what would you have done tonight?
- **Shown as:** Still. Assets: ST16.
- **Choices:**
  - *Banter (honest with Ruben)*: Ask Ruben honestly what he thinks. -> **T+1, C+3, ruben_hint = true**. Reply: He drops the deadpan and tells you the one thing that unlocks her trust.
  - *Sweet (romantic)*: "Asked you to stay. Without the act." -> **T+2, C+6**. Reply: She turns her water glass slowly. "Okay."
  - *Bold (suggestive)*: "Walked you upstairs about two hours ago." -> **T+6, C+1**. Reply: "Two hours," she repeats. "Ambitious."
- **Next:** s17

### Scene 17: Blackout and One Blanket
- **Where:** Room 404, midnight. Room 404 in blackout: lamp dead, cobalt snowlight across the bed, radiator ticking cold, the recorder's red LED on the nightstand.
- **Characters / look:** Hana. Hana Look B (changed back into the dry ivory shirt after the snow)
- **What happens:** Back from the cold, you are both changing out of snow-wet clothes when the power dies mid-sentence. UNIVERSAL PAYBACK (audit fix): if washroom_reaction is lingered, she catches you looking and says "Relax. I'm looking at the ceiling. Like a person." / "Eyes up, roommate." One blanket. She turns on the recorder and you listen to yourselves breathing. Real talk starts; the secret can unlock here.
- **Shown as:** Video: SP6 Midnight Blackout & Payback (shared hero clip). Keyframe exists (s3-openai). Assets: V07.
- **Choices:**
  - *Banter (normal)*: "Take it. I'll keep warm with my coat." -> **T+1, C+3**. Reply: She pulls the blanket aside anyway. "You are not freezing for a rule I wrote."
  - *Sweet (romantic)*: "We share it. Not a bit, not a bluff. Cold is cold." -> **T+3, C+7, blanket_shared = true**. Reply: She shifts to make room. "For the record, my feet are freezing."
  - *Bold (suggestive)*: "Come here. I'll bring the heat, you bring the rules." -> **T+8, C+1, blanket_shared = true**. Reply: "Rule four: you don't say things like that and expect me to answer calmly."
  - *Sweet (asks about the secret)*: Ask why she has two huge bags for a quick gig, and what the 9 AM voicemail is. -> **T+2, C+6** (learned_real_secret = true only if Connection >= 55 after this choice, or >= 50 with noticed_ticket_lie). Reply: She is quiet for a long time. Then she tells you.
- **Next:** s18

### Scene 18: 2 AM: Are We Still Pretending?
- **Where:** Room 404 window seat, 2 AM. Room 404 window seat: snowlight on the glass, the recorder lying between you, one blanket.
- **Characters / look:** Hana. Hana Look B
- **What happens:** Nobody is performing anymore. She puts the recorder between you and gives you thirty seconds: are we still pretending? The secret can also unlock here.
- **Shown as:** Video: SP7 2 AM Stand-Off (shared hero clip). Assets: V08.
- **Choices:**
  - *Banter (honest)*: "Part of it was never pretend. I just don't know how to say which part." -> **T+2, C+5, stand_off_answer = honest**. Reply: "That's the most uncomfortable honest thing I've heard. Thank you."
  - *Sweet (all-in)*: "No. I haven't been pretending since the zipper. Maybe since the bar." -> **T+3, C+7, stand_off_answer = all_in**. Reply: She stops the recording and holds it. "Say it again."
  - *Bold (heat)*: "I stopped pretending the second you walked out in my shirt." -> **T+8, C+1, stand_off_answer = heat**. Reply: Her pulse is visible at her throat. "Then don't talk."
  - *Banter (dodge)*: Laugh it off: "It's two in the morning. Ask me when the flights are back." -> **T-4, stand_off_answer = dodge**. Reply: She turns the recorder off. "Sure. When the flights are back."
- **Next:** s19


## Act 4: Flights Reopen (Sunday morning)

### Scene 19: 5 AM: Phones Buzz
- **Where:** Room 404, Sunday 5 AM. Room 404 at blue dawn: two phones lit on the nightstand, boarding passes glowing, snow easing outside.
- **Characters / look:** Hana. Hana Look B
- **What happens:** Both screens light up with boarding passes. Her lock screen shows 'Scheduled send: 9:00 AM - Mom' (audit fix: ticking clock). She reads hers three times.
- **Shown as:** Still. Assets: ST19.
- **Choices:**
  - *Banter (normal)*: "Sunday flights. We survived the weekend." -> **T+1, C+2**. Reply: "Survived," she says. "Sure."
  - *Sweet (romantic)*: Ask gently about the scheduled message. -> **T+2, C+5**. Reply: "It's nothing. It's... later." If Connection is high she almost tells you.
  - *Banter (safe)*: Start packing and give her space. -> **T-3**. Reply: She watches you fold a shirt that isn't yours.
- **Next:** s20

### Scene 20: Checkout (Gate A: Cover Blown)
- **Where:** Hotel lobby front desk, Sunday ~7 AM. Lobby front desk in morning light: Odile in a wool shawl holding the shuttle manifest, Theo with a weekend duffel, Ruben at the breakfast counter.
- **Characters / look:** Hana, Odile, Theo, Ruben. Hana Look A; Odile with shawl; Theo dark trench
- **What happens:** Odile pays you the dryest compliment of the weekend. GATE A: if (theo_challenged == escalated AND bar_kiss_bluff == failed) OR lies_caught >= 3, the lie collapses here and the story ends on E4 Cover Blown. Otherwise she points out the door to the shuttle and the one back upstairs.
- **Shown as:** Still for checkout; E4 video if triggered. Assets: ST20 (+ V10 if E4).
- **Fix / note:** Gate A early exit.
- **Choices:**
  - *Banter (normal)*: Thank Odile and admit nothing. -> **T+1, C+2** -> s21. Reply: "Of course, dear. Have a safe flight."
  - *Sweet (honest with Odile)*: Tell Odile quietly that you weren't a couple on Friday. -> **T+2, C+4, odile_ally = true** -> s21. Reply: "I know, dear. I've known since the key card."
  - *Bold (suggestive)*: Ask which door leads back upstairs. -> **T+4, C+1** -> s21. Reply: Odile slides a spare key across with two fingers.
- **Next:** s21

### Scene 21: The Shuttle Door (Gate B: One More Night)
- **Where:** Airport shuttle, Sunday ~7:40 AM. Hotel shuttle at the snowy entrance: fogged windows, bench seats, one shared armrest, the driver loading bags.
- **Characters / look:** Hana. Hana Look A (ivory shirt folded in her carry-on if borrowed_shirt)
- **What happens:** Two seats, one armrest. Hana slips the recorder into your pocket without asking. GATE B: if T >= 75 AND C >= 40 AND bar_kiss_bluff == kissed AND stand_off_answer == heat, she pulls you off the shuttle and back into the snow: E2 One More Night.
- **Shown as:** Video: SP8 Shuttle Door (shared hero); E2 clip if triggered. Assets: V09 (+ V11 if E2).
- **Fix / note:** Gate B early exit.
- **Choices:**
  - *Banter (normal)*: Offer her an earbud for the ride. -> **T+1, C+2** -> s22. Reply: She takes it. The song is terrible. She keeps it.
  - *Sweet (romantic)*: Rest your hand on the shared armrest, palm up. -> **T+2, C+5** -> s22. Reply: Her fingers land next to yours, not quite touching.
  - *Bold (suggestive)*: "We could miss this shuttle." -> **T+6, C+1** -> s22. Reply: "We could," she says, watching the hotel door.
- **Next:** s22

### Scene 22: Gate 12, Again (Gate C resolver)
- **Where:** Gate 12, Sunday ~8:30 AM. Gate 12 in morning light: departure boards green again, the same lounge bar stools, jet bridge connected, snow thinning.
- **Characters / look:** Hana. Hana Look A
- **What happens:** The room where it began. Final boarding call. She holds her boarding pass in one hand and the recorder in the other: "I don't say goodbye. Give me a reason." Your last move, or a typed line, then Gate C resolves E1, E2, E3, E5 or E6.
- **Shown as:** Still for the gate, then the ending clip. Assets: ST22 + ending clip.
- **Fix / note:** Gate C resolver.
- **Choices:**
  - *Banter (normal)*: "Text me when you land. Lots of cities have flights. I'll find one." -> **C+3**. Reply: "A plan that's boring." She almost smiles. "I'll text you the room tone."
  - *Sweet (romantic)*: "Don't board yet. Tell me where you're really going, and I'll tell you what I'd skip a flight for." -> **T+2, C+7**. Reply: Her hand loosens on the pass. "Okay. Sit."
  - *Bold (suggestive)*: "One more night. Or one more kiss to remember." -> **T+8**. Reply: She looks at the gate. Then at you. Then pockets her boarding pass.
  - *Banter (dodge)*: Say a polite goodbye first and step back. -> **T-3**. Reply: "Right," she says. "Goodbye, then."


## The six endings and how each is reached

| Ending | Flavour | UI badge | Where | Condition |
|---|---|---|---|---|
| E1 Missed Flight | True Romance | Sweet | Gate 12 at dawn | Gate C step 2: C >= 70 AND T >= 55 AND learned_real_secret AND stand_off_answer in [honest, all_in] |
| E2 One More Night | Electric Slow-Burn | Bold | Shuttle door, back through the snow, Room 404 door with the Do Not Disturb card | Gate B at Scene 21: T >= 75 AND C >= 40 AND bar_kiss_bluff == kissed AND stand_off_answer == heat. Fallback at Gate C step 3: T >= 75 AND C >= 40 |
| E3 Same City Next Week | Warm Slow-Burn | Sweet | Airport doors at dawn | Gate C step 4: C >= 55 AND learned_real_secret. Or step 5: (C >= 45 OR T >= 45) AND C >= T |
| E4 Cover Blown | Chaotic Wildcard | Cliffhanger | Hotel lobby at checkout | Gate A at Scene 20: (theo_challenged == escalated AND bar_kiss_bluff == failed) OR lies_caught >= 3 |
| E5 Ghost at Gate 12 | Bittersweet Tease | Cliffhanger | Gate 12 lounge bar, empty stool | Gate C step 1: stand_off_answer == dodge OR (T >= 60 AND C < 40). Or step 5: (C >= 45 OR T >= 45) AND C < T |
| E6 Strangers With a Story | Grounded | Cliffhanger | Gate 12, then a plane window above the clouds | Gate C step 6: otherwise (T < 45 AND C < 45) |

**Resolver, in play order**
1. **Gate A, Scene 20 lobby checkout:** if (theo_challenged == escalated AND bar_kiss_bluff == failed) OR lies_caught >= 3, end on **E4 Cover Blown**.
2. **Gate B, Scene 21 shuttle door:** if T >= 75 AND C >= 40 AND bar_kiss_bluff == kissed AND stand_off_answer == heat, end on **E2 One More Night**.
3. **Gate C, Scene 22 Gate 12,** first match wins:
   1. stand_off_answer == dodge OR (T >= 60 AND C < 40): **E5 Ghost at Gate 12**
   2. C >= 70 AND T >= 55 AND learned_real_secret AND stand_off_answer in [honest, all_in]: **E1 Missed Flight**
   3. T >= 75 AND C >= 40: **E2 One More Night** (fallback for high-heat runs without the bar kiss)
   4. C >= 55 AND learned_real_secret: **E3 Same City Next Week**
   5. C >= 45 OR T >= 45: **E3** if C >= T, else **E5**
   6. Otherwise: **E6 Strangers With a Story**

The audit verified this cascade has no dead zones across the full Tension x Connection grid. The Scene 22 choice (or typed line) is scored first, then Gate C runs.

- **E1 Missed Flight:** She cancels the 9 AM voicemail, plays you the blackout recording, tells you about Tokyo and her mother, and stays one more day. Clip V12.
- **E2 One More Night:** The shuttle door closes without you; she pockets her boarding pass and pulls you back to the hotel. Fade on the DND card. Clip V11.
- **E3 Same City Next Week:** Shared coffee, your number on her wrist: "See you Tuesday." Clip V13.
- **E4 Cover Blown:** Theo, Odile, Ruben and the airline agent in one frame; embarrassment, then laughter; Odile hands over the honeymoon-basket receipt. Clip V10.
- **E5 Ghost at Gate 12:** She's gone. A boarding-pass stub and a pretzel with a note: "I'm bad at this. Ask me again." Clip V14.
- **E6 Strangers With a Story:** A friendly handshake, a smile, and a story that gets better every time you tell it. Clip V15.

## Claude Design UI fit
- **Screens:** explore, story page, library, first-play flow (age check, name, how it plays, save spot), player desktop and mobile, ending.
- **Player:** 9:16 capsule; scene label like "Gate 12 lounge, Friday night, scene 3 of 5"; desktop shows the act's scene list on the left with Connection and Tension meters; choices are the only Frost surfaces, each tagged Banter / Sweet / Bold; typed move field; +2 Connection / +2 Tension pops after a pick.
- **Palette:** Dusk #171029, Twilight Plum #2A2140, Lavender Haze #6B4E8C, Dusty Rose #C98FA0, Frost #FFF5F2, Peach #FFC9A8 (Connection), Rose Gold #E8A69A, Lilac #C9B8FF (Tension). Afterglow gradient Peach to Rose Gold to Lilac.
- **Type:** Fredoka 600/700 for headlines and buttons, Quicksand for dialogue (700 over footage) and choices.
- **Mismatches to settle before coding:** the design's story page and library say Room 404 has **3 endings** (Sweet / Bold / Cliffhanger), but the story has 6. Proposal: keep 6 endings and group them under the 3 badges (Sweet: E1, E3; Bold: E2; Cliffhanger: E4, E5, E6), or show 6 slots. The story page calls Hana a "travel photographer" and the hotel "Hotel Meridian"; the blueprint makes her a field recordist. The design meters are out of 10 while the story stats run 0-100, so the UI should show stats divided by 10.

## Production rules
- Stills for dialogue and quiet scenes. Video only for pivotal, high-tension moments with real motion.
- Every video is image-to-video from an approved keyframe. Pitch the scene, make the OpenAI gpt-image-2 keyframe, and spend video credits only after Shauraya confirms.
- Branch-specific videos at 480p. Shared hero clips at 720p vertical if the budget allows, otherwise 480p.
- Style: theatrical 2D Japanese anime film still, charcoal ink outlines, two-tone cel shading, cobalt snowlight against amber tungsten, 35mm grain, clean attractive faces, realistic 21+ proportions, a distinct setting for every location, PG-13.
