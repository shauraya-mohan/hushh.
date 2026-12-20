# Room 404 - Act 2 expanded script

Scenes 6-11 (including 10B). Every tap moves to the next beat, and every beat has its own image. Each choice branch runs for its own extra beats, with its own images, before rejoining the next scene. In Scene 11 the ally and cocky beats are optional and lead into the path A/B/C choice.

Images are in `images/`, named by beat id. Strips are in `strips/` (two parts per scene: opening beats, then the choice branches).

Locked looks: Hana (23). New bathrobe scenes: Scene 8B she wears the plush white hotel bathrobe, loosely tied, over nothing else (non-explicit); Scene 10C she wears the bathrobe loosely over the borrowed ivory shirt. Scene 6-7: black ribbed mock-neck sweater, hair down. Scene 8 (Steam): wrapped modestly in a white bath towel, suggestive but non-explicit. Scene 9: snow-soaked jacket, then Look B, the oversized borrowed ivory button-up shirt, only inside Room 404. Scenes 10-10B: Look B ivory shirt. Scene 11: coat over the ivory shirt at breakfast. Odile as in the character references.

Scene 10 keeps the approved teasing image for `s10-b3`: Hana on her stomach on her elbows, facing you with a teasing smile, feet kicked up. The safe choice does not use an asleep, face-in-pillow image.

Face-angle rule: no two consecutive images on any path share the same face angle, face positioning, or expression, including scene joins and the join from the end of Act 1 into Scene 6.

## Scene 6: Ground Rules

### Opening beats (tap to continue)

**1. `s06-b1`**  image: `images/s06-b1.png` (new)  
*Face: over the shoulder, looking back | sly raised eyebrow, daring half-grin*

- NARR: Room 404. Half past midnight. One bed. She drops her recorder on the nightstand and turns to face you.
- HANA: "Before anyone sleeps, we have a legal problem. One bed, two people, zero rules. I don't do zero rules."

**2. `s06-b2`**  image: `images/s06-b2.png` (reused from act2/s06-base.png)  
*Face: high angle, lying back on the pillow, looking up | proud beaming grin, eyes closed*

- She flops back against the pillows and holds up the stationery like a treaty.
- HANA: "Ground rules. Three each. Written, signed, binding. Mine first, because I have better handwriting and better rules."

**3. `s06-b3`**  image: `images/s06-b3.png` (new)  
*Face: profile right, chin lifted | stern mock-official frown, lips pursed*

- HANA (reading aloud): "Rule one: the middle of the bed is international waters."
- HANA: "Rule two: no recording anyone sleeping. That's my thing."

**4. `s06-b4`**  image: `images/s06-b4.png` (new)  
*Face: front, head tilted down | secretive narrowed eyes, finger pressed to lips*

- NARR: Rule three is crossed out. Hard. You can't read what it said.
- HANA: "Rule three is... redacted. Next."

**5. `s06-b5`**  image: `images/s06-b5.png` (reused from act2/s06-filler-phone.png)  
*Face: profile left, looking down | guarded wary glance, closed off*

- NARR: Her phone buzzes on the nightstand. The screen lights up: 'Mom (Hardware Store)'. She flips it face-down without reading it.
- HANA: "Spam." It buzzes again under her palm. She doesn't look.

### Choice

- **banter**: YOU (banter): Add a rule of your own: "No stealing pretzels after midnight."  [T+1 C+3]
- **sweet**: YOU (sweet): "Your rules. I'll follow them. Even the crossed-out one."  [T+2 C+6]
- **bold**: YOU (bold): "Rule four: whoever crosses the middle first makes breakfast."  [T+7 C+1]

### After choosing BANTER

**6. `s06-banter-r`**  image: `images/s06-banter-r.png` (new)  
*Face: front, head tilted | flat unimpressed look, eyes rolled*

- YOU (banter): Add a rule of your own: "No stealing pretzels after midnight."  [T+1 C+3]
- HANA: "That's not a rule, that's a grudge." She signs anyway.

**7. `s06-banter-2`**  image: `images/s06-banter-2.png` (new)  
*Face: low angle, chin lifted | smug triumphant smirk, pen raised*

- HANA: "Fine. Amendment: no stealing pretzels, and no bringing up pretzels. That's two rules for the price of one grudge."

**8. `s06-banter-3`**  image: `images/s06-banter-3.png` (new)  
*Face: high angle, head bowed over the page | giggling, biting her lip*

- NARR: She writes your rule in tiny letters at the bottom and underlines it twice.
- HANA: "There. History will remember you as the pretzel clause."
- NARR: She caps the pen. Lights out in ten.

*Rejoins: Scene 7: Two Truths and a Lie.*

### After choosing SWEET

**9. `s06-sweet-r`**  image: `images/s06-sweet-r.png` (reused from act2/s06-choice-sweet.png)  
*Face: front, chin lowered | flustered blush, wide eyes, caught*

- YOU (sweet): "Your rules. I'll follow them. Even the crossed-out one."  [T+2 C+6]
- NARR: She glances at the crossed-out line.
- HANA: "You can follow the rules you can read. Just not that one."

**10. `s06-sweet-2`**  image: `images/s06-sweet-2.png` (new)  
*Face: 3/4 left, looking away | shy soft smile, embarrassed*

- She folds the stationery in half so the crossed-out line is inside.
- HANA (quietly): "That one was a joke I wrote too early. Forget you saw it."

**11. `s06-sweet-3`**  image: `images/s06-sweet-3.png` (new)  
*Face: over the shoulder, looking back | warm teasing smile, eyes bright*

- She slides the folded page under her pillow.
- HANA: "Stick to the rules you can read. That's plenty for one night."
- NARR: Lights out in ten.

*Rejoins: Scene 7: Two Truths and a Lie.*

### After choosing BOLD

**12. `s06-bold-r`**  image: `images/s06-bold-r.png` (reused from act2/s06-choice-bold.png)  
*Face: 3/4 left, leaning forward | challenging smirk, pen pointed*

- YOU (bold): "Rule four: whoever crosses the middle first makes breakfast."  [T+7 C+1]
- HANA: "Bold of you to assume you won't be the one making breakfast."

**13. `s06-bold-2`**  image: `images/s06-bold-2.png` (new)  
*Face: low angle, looking down at viewer | wicked competitive grin*

- She draws a line down the middle of the duvet with her finger.
- HANA: "Border established. I have never lost a border dispute."

**14. `s06-bold-3`**  image: `images/s06-bold-3.png` (new)  
*Face: profile left, chin tucked | sly sideways glance, biting the pen*

- HANA: "And for the record, I like my eggs burnt and my coffee strong. Start practising."
- NARR: She puts the pen behind her ear. Lights out in ten.

*Rejoins: Scene 7: Two Truths and a Lie.*

## Scene 7: Two Truths and a Lie

### Opening beats (tap to continue)

**1. `s07-b1`**  image: `images/s07-b1.png` (reused from act2/s07-base.png)  
*Face: front, head tipped | open laugh, eyes crinkled*

- NARR: 1:15 AM. The minibar has been raided onto a room-service tray on the carpet.
- HANA: "New game. Two truths and a lie. I'm very good at this. People have cried."

**2. `s07-b2`**  image: `images/s07-b2.png` (new)  
*Face: low angle, chin up | mischievous explaining grin, finger up*

- HANA: "Rules: three statements, one lie. Guess wrong and you owe a minibar item. Guess right and I owe you an answer. Any answer."

**3. `s07-b3`**  image: `images/s07-b3.png` (reused from act2/s07-filler-ticket.png)  
*Face: profile right, head bowed | quiet guarded look down, subdued*

- HANA: "One: I once recorded a thunderstorm for six hours and fell asleep in it."
- HANA: "Two: I've been kicked out of a library for laughing."
- HANA (quieter): "Three: I have a return ticket for next month."
- NARR: She says the third one lightly, like it weighs nothing.

**4. `s07-b4`**  image: `images/s07-b4.png` (new)  
*Face: 3/4 right, head tilted | daring challenging smirk, chin on hand*

- HANA: "So. Which one's the lie? Choose carefully. The almonds cost nine dollars."

### Choice

- **observant**: YOU (observant): "Your lie was the return ticket. You touched your ear cuff."  [T+1 C+3, noticed_ticket_lie = true]
- **sweet**: YOU (sweet): "Forget her game. Here's my true thing: I told the agent we met a year ago, and part of me wishes we had."  [T+3 C+7]
- **bold**: YOU (bold): "My turn, then. Truth: I noticed your mouth before I knew your name. Lie: I've stopped noticing."  [T+8 C+2]
- **banter**: YOU (banter): "I've never been on a flight I wasn't nervous about. That one's true. Your turn."  [T+1 C+5]

### After choosing OBSERVANT

**5. `s07-observant-r`**  image: `images/s07-observant-r.png` (reused from act2/s07-choice-observant.png)  
*Face: 3/4 left, hand at ear cuff | caught, evasive glance away*

- YOU (observant): "Your lie was the return ticket. You touched your ear cuff."  [T+1 C+3, noticed_ticket_lie = true]
- HANA: "...Lucky guess." She doesn't meet your eyes.

**6. `s07-observant-2`**  image: `images/s07-observant-2.png` (new)  
*Face: high angle, head bowed | flustered, hiding behind her glass*

- She picks up her glass and drinks, slowly, buying time.
- HANA: "I touch my ear cuff all the time. That doesn't mean anything."

**7. `s07-observant-3`**  image: `images/s07-observant-3.png` (new)  
*Face: profile left | small uneasy smile, eyes lowered*

- NARR: She sets the glass down and turns the return ticket over in her fingers. She doesn't say when she booked it.
- HANA: "Fine. You win an answer. Ask me something else."

*Rejoins: Scene 8: Steam.*

### After choosing SWEET

**8. `s07-sweet-r`**  image: `images/s07-sweet-r.png` (reused from act2/s07-choice-sweet.png)  
*Face: front | startled laugh, hand on chest, surprised*

- YOU (sweet): "Forget her game. Here's my true thing: I told the agent we met a year ago, and part of me wishes we had."  [T+3 C+7]
- HANA: She laughs too loudly, then stops. "You didn't have to make that one easy."

**9. `s07-sweet-2`**  image: `images/s07-sweet-2.png` (new)  
*Face: low angle, looking up | warm surprised smile, eyes soft and wide*

- HANA: "A whole year. What would we have done with a year?"
- YOU: "Fought over more pretzels."

**10. `s07-sweet-3`**  image: `images/s07-sweet-3.png` (new)  
*Face: over the shoulder, looking back | shy pleased smile, blush*

- She turns to put the snacks back on the tray, and smiles where she thinks you can't see.
- HANA: "Your turn. And no more easy ones."

*Rejoins: Scene 8: Steam.*

### After choosing BOLD

**11. `s07-bold-r`**  image: `images/s07-bold-r.png` (reused from act2/s07-choice-bold.png)  
*Face: profile left | cool unimpressed, lips pressed*

- YOU (bold): "My turn, then. Truth: I noticed your mouth before I knew your name. Lie: I've stopped noticing."  [T+8 C+2]
- HANA: "...That's a lie. Obviously." She turns the recorder off. "I mean the part about you stopping. Not the part about my mouth."

**12. `s07-bold-2`**  image: `images/s07-bold-2.png` (new)  
*Face: front, head tilted | mock-outraged glare, blushing, finger pointed*

- HANA: "That is not how the game works. You can't just say things."

**13. `s07-bold-3`**  image: `images/s07-bold-3.png` (new)  
*Face: high angle, head bowed, eyes up | flustered laugh, biting lip*

- NARR: She reaches for the recorder, remembers she already turned it off, and laughs at herself.
- HANA: "Next round. I'm going first. And I'm winning."

*Rejoins: Scene 8: Steam.*

### After choosing BANTER

**14. `s07-banter-r`**  image: `images/s07-banter-r.png` (reused from act2/s07-choice-banter.png)  
*Face: 3/4 right | amused knowing smile*

- YOU (banter): "I've never been on a flight I wasn't nervous about. That one's true. Your turn."  [T+1 C+5]
- HANA: "Nervous flyer, brave liar. That's a very specific pairing."

**15. `s07-banter-2`**  image: `images/s07-banter-2.png` (new)  
*Face: profile right, chin lifted | delighted teasing laugh*

- HANA: "Do you grip the armrest? Do you do the little breathing thing? I need details."

**16. `s07-banter-3`**  image: `images/s07-banter-3.png` (new)  
*Face: low angle, head tipped | warm grin, offering a snack*

- She holds out the nine-dollar almonds.
- HANA: "Consolation prize. For bravery in the air."
- NARR: The radiator knocks. Somewhere down the hall, a pipe groans.

*Rejoins: Scene 8: Steam.*

## Scene 8: Steam

### Opening beats (tap to continue)

**1. `s08-b1`**  image: `images/s08-b1.png` (new)  
*Face: front | sleepy yawn, rubbing one eye*

- NARR: 2 AM. She takes the bathroom first. The shower runs. The radiator knocks so loudly it drowns out the water.

**2. `s08-b2`**  image: `images/s08-b2.png` (reused from act2/s08-filler-knock.png)  
*Face: seen from behind / door | no face: her hand knocking on the wood*

- NARR: The shower stops. A knock from inside.
- HANA (through the door): "Towel? I left it on the chair. The latch sticks, so just push."

**3. `s08-b3`**  image: `images/s08-b3.png` (reused from act2/s08-base.png)  
*Face: over the shoulder, looking back | startled glare, wide eyes*

- NARR: You push. The door gives. Backlit steam, and one second that lasts a week.
- HANA: "...That was not a knock."

### Choice

- **respectful**: YOU (respectful): Back out, eyes on the ceiling, apologise through the door.  [T+1 C+6, washroom_reaction = respectful]
- **joke**: YOU (joke): Crack a joke as you back out: "Sorry! I thought this was the steam room."  [T+2 C+3, washroom_reaction = deflected]
- **lingered**: YOU (lingered): Hold the look a beat too long before you look away.  [T+8 C-2, washroom_reaction = lingered]

### After choosing RESPECTFUL

**4. `s08-respectful-r`**  image: `images/s08-respectful-r.png` (reused from act2/s08-choice-respectful.png)  
*Face: 3/4, peeking around the door | flustered, shy, cheeks pink*

- YOU (respectful): Back out, eyes on the ceiling, apologise through the door.  [T+1 C+6, washroom_reaction = respectful]
- HANA: "Knock. Like a person." Then, very quietly: "...Thank you."

**5. `s08-respectful-2`**  image: `images/s08-respectful-2.png` (new)  
*Face: profile left | soft relieved smile, eyes closed*

- NARR: Through the door, a small laugh.
- HANA: "You looked at the ceiling. I heard you look at the ceiling. Nobody looks at the ceiling."

**6. `s08-respectful-3`**  image: `images/s08-respectful-3.png` (new)  
*Face: front, head tilted | grateful warm grin, peeking out*

- The door opens a crack. Her hand appears, then her face.
- HANA: "Towel delivered. Dignity mostly intact. Points awarded."

*Rejoins: Scene 8B: The Hotel Bathrobe.*

### After choosing JOKE

**7. `s08-joke-r`**  image: `images/s08-joke-r.png` (reused from act2/s08-choice-joke.png)  
*Face: front | mock-angry shout, mouth open*

- YOU (joke): Crack a joke as you back out: "Sorry! I thought this was the steam room."  [T+2 C+3, washroom_reaction = deflected]
- HANA (through the door): "Oh no. He's making jokes. Do not make jokes."

**8. `s08-joke-2`**  image: `images/s08-joke-2.png` (new)  
*Face: high angle, head bowed | laughing despite herself, hand over mouth*

- NARR: A pause. Then a muffled snort from inside.
- HANA: "That pun was a crime. I'm reporting it to the radiator."

**9. `s08-joke-3`**  image: `images/s08-joke-3.png` (new)  
*Face: 3/4, head bowed | comic frustrated pout, cheeks puffed, mid pillow throw*

- NARR: She comes out dressed and throws a pillow at your head without a word.
- HANA: "That's for the pun."

*Rejoins: Scene 8B: The Hotel Bathrobe.*

### After choosing LINGERED

**10. `s08-lingered-r`**  image: `images/s08-lingered-r.png` (reused from act2/s08-choice-lingered.png)  
*Face: 3/4 left, looking down | shy, flustered, glancing down*

- YOU (lingered): Hold the look a beat too long before you look away.  [T+8 C-2, washroom_reaction = lingered]
- HANA: "Eyes. Up." Her voice shakes.

**11. `s08-lingered-2`**  image: `images/s08-lingered-2.png` (new)  
*Face: profile right, chin lifted | flustered glare, cheeks burning*

- NARR: The door clicks shut. Steam drifts under it.
- HANA (through the door): "I'm counting to ten. Be somewhere else by ten."

**12. `s08-lingered-3`**  image: `images/s08-lingered-3.png` (new)  
*Face: over the shoulder, looking back | cool narrowed stare, lips pressed*

- NARR: When she comes out, she doesn't look at you. She looks at the latch.
- HANA: "This latch is getting fixed. Tomorrow. By someone."

*Rejoins: Scene 8B: The Hotel Bathrobe.*

## Scene 8B: The Hotel Bathrobe

### Opening beats (tap to continue)

**1. `s08r-b1`**  image: `images/s08r-b1.png` (new bathrobe scene)  
*Face: profile left, looking down | soft private smile, tying the belt*

- NARR: 2:15 AM. The bathroom door opens again and steam rolls out.
- HANA (not looking up): "Relax. I found the hotel bathrobe. It's fluffier than anything I packed."

**2. `s08r-b2`**  image: `images/s08r-b2.png` (new bathrobe scene)  
*Face: low angle, chin up | sly teasing smirk, eyebrow raised*

- NARR: She turns, catches you looking, and doesn't pull the collar closed.
- HANA: "Eyes up here. Or don't. I'm curious which one you'll pick."

**3. `s08r-b3`**  image: `images/s08r-b3.png` (new bathrobe scene)  
*Face: high angle, sitting on the bed, looking up | playful challenging grin*

- NARR: She sits on the edge of the bed and crosses her legs, the robe falling open at the knee.
- HANA: "So. Are you going to say something, or just keep staring like the radiator?"

### Choice

- **banter**: YOU (banter): "I'm not staring. I'm admiring the hotel's bathrobe budget."  [T+2 C+3]
- **sweet**: YOU (sweet): "You look warm. That's all I'm going to say."  [T+3 C+6]
- **bold**: YOU (bold): "The robe suits you. I'd hate to see it go."  [T+8 C+1]

### After choosing BANTER

**4. `s08r-banter-r`**  image: `images/s08r-banter-r.png` (new bathrobe scene)  
*Face: over the shoulder, looking back | mock-offended gasp, hand on chest*

- YOU (banter): "I'm not staring. I'm admiring the hotel's bathrobe budget."  [T+2 C+3]
- HANA (gasping): "The bathrobe budget. Wow. Romantic."

**5. `s08r-banter-2`**  image: `images/s08r-banter-2.png` (new bathrobe scene)  
*Face: 3/4 right, head tilted | laughing, eyes crinkled*

- NARR: She laughs and throws a spare towel at your face.
- HANA: "For the record, it's very soft. You can be jealous from over there."

*Rejoins: Scene 9: The Zipper.*

### After choosing SWEET

**6. `s08r-sweet-r`**  image: `images/s08r-sweet-r.png` (new bathrobe scene)  
*Face: front, head tilted down | shy warm blush, small smile*

- YOU (sweet): "You look warm. That's all I'm going to say."  [T+3 C+6]
- HANA (quietly): "That's... annoyingly nice."

**7. `s08r-sweet-2`**  image: `images/s08r-sweet-2.png` (new bathrobe scene)  
*Face: profile right, looking at the window | soft dreamy smile*

- NARR: She pulls the robe a little closer and looks out at the snow.
- HANA: "Stay on your side of the bed, and I'll let you borrow it tomorrow."

*Rejoins: Scene 9: The Zipper.*

### After choosing BOLD

**8. `s08r-bold-r`**  image: `images/s08r-bold-r.png` (new bathrobe scene)  
*Face: 3/4 left, chin lowered | daring slow smile, lip caught*

- YOU (bold): "The robe suits you. I'd hate to see it go."  [T+8 C+1]
- HANA: "Then stop looking at it like that." She doesn't move away.

**9. `s08r-bold-2`**  image: `images/s08r-bold-2.png` (new bathrobe scene)  
*Face: over the shoulder, looking back | laughing out loud, eyes bright*

- NARR: She turns away, then looks back over her shoulder, laughing.
- HANA: "Careful. Compliments after 2 AM cost extra."

*Rejoins: Scene 9: The Zipper.*

## Scene 9: The Zipper

### Opening beats (tap to continue)

**1. `s09-b1`**  image: `images/s09-b1.png` (new)  
*Face: low angle, chin up | shivering, teeth chattering, exasperated*

- NARR: 2:30 AM. She comes back from the ice machine with a bucket and a jacket soaked through with snow.
- HANA: "The ice machine is outside. Outside is basically a snowdrift. Lesson learned."

**2. `s09-b2`**  image: `images/s09-b2.png` (reused from act2/s09-base.png)  
*Face: 3/4, head bowed | comic frustrated pout, cheeks puffed*

- NARR: The zipper is jammed. Her fingers are too frozen to work it.
- HANA: "It's stuck. It's frozen stuck. I live here now, inside this jacket."

**3. `s09-b3`**  image: `images/s09-b3.png` (new)  
*Face: profile left | grumpy determined scowl, pulling*

- She tugs. The pull doesn't move.
- HANA: "Don't help. I'm winning."

### Choice

- **banter**: YOU (banter): "Let me hold the bottom. You work the pull. Two-person job."  [T+2 C+3, borrowed_shirt = true]
- **sweet**: YOU (sweet): "Take the shirt. It's clean, and it's the warmest thing I own."  [T+3 C+7, borrowed_shirt = true]
- **bold**: YOU (bold): "I can look away, or I can help. You pick, but pick fast."  [T+8 C-1, borrowed_shirt = true]

### After choosing BANTER

**4. `s09-banter-r`**  image: `images/s09-banter-r.png` (reused from act2/s09-choice-banter.png)  
*Face: 3/4 right | exasperated half-smile, glancing aside*

- YOU (banter): "Let me hold the bottom. You work the pull. Two-person job."  [T+2 C+3, borrowed_shirt = true]
- HANA: "Teamwork. Gross. Fine. Left a little. No, my left."

**5. `s09-banter-2`**  image: `images/s09-banter-2.png` (new)  
*Face: front, head tilted | triumphant laugh, zipper freed*

- NARR: The zipper gives with a squeak.
- HANA: "Ha! Teamwork. I'll deny it."

**6. `s09-banter-3`**  image: `images/s09-banter-3.png` (reused from act2/s09-filler-shirt.png)  
*Face: over the shoulder, looking back | dry warning look, brow raised*

- NARR: She takes the ivory shirt from your suitcase and disappears into the bathroom. She comes out in it, sleeves over her hands.
- HANA: "Do not comment."

*Rejoins: Scene 10: Pillow Wall.*

### After choosing SWEET

**7. `s09-sweet-r`**  image: `images/s09-sweet-r.png` (reused from act2/s09-choice-sweet.png)  
*Face: high angle, head bowed | shy touched smile, looking down*

- YOU (sweet): "Take the shirt. It's clean, and it's the warmest thing I own."  [T+3 C+7, borrowed_shirt = true]
- NARR: She takes it and looks at the label for a long moment.
- HANA (softly, in a voice you haven't heard yet): "Thank you."

**8. `s09-sweet-2`**  image: `images/s09-sweet-2.png` (new)  
*Face: profile right | soft tender smile, eyes lowered*

- NARR: She holds the shirt against her chest for a second before she goes to change.
- HANA: "It smells like airports. That's not a complaint."

**9. `s09-sweet-3`**  image: `images/s09-sweet-3.png` (new)  
*Face: low angle, looking up | shy warm smile, sleeves over hands*

- She comes out of the bathroom in the ivory shirt, sleeves over her hands, hair clipped up.
- HANA: "It's too big. It's perfect. Don't say anything nice, I'll get weird."

*Rejoins: Scene 10: Pillow Wall.*

### After choosing BOLD

**10. `s09-bold-r`**  image: `images/s09-bold-r.png` (new)  
*Face: front, arms crossed | cool unimpressed stare, one brow raised*

- YOU (bold): "I can look away, or I can help. You pick, but pick fast."  [T+8 C-1, borrowed_shirt = true]
- HANA: "Eyes on the window. Count to thirty. If you cheat I'll know. I'll hear it."

**11. `s09-bold-2`**  image: `images/s09-bold-2.png` (new)  
*Face: over the shoulder, looking back | daring raised eyebrow, smirk*

- NARR: You face the snowy window. Behind you, the zipper squeaks, then a drawer.
- HANA: "Twenty-nine. Twenty-eight. You're breathing like a guilty person."

**12. `s09-bold-3`**  image: `images/s09-bold-3.png` (new)  
*Face: front, chin lifted | mock-stern pout, arms folded in sleeves*

- She comes out in the ivory shirt, sleeves over her hands.
- HANA: "Thirty. You passed. Barely. Do not comment on the shirt."

*Rejoins: Scene 10: Pillow Wall.*

## Scene 10: Pillow Wall

### Opening beats (tap to continue)

**1. `s10-b1`**  image: `images/s10-b1.png` (new)  
*Face: 3/4 left | bossy cheerful grin, holding a pillow*

- NARR: 3 AM. She stands on the bed with an armful of pillows.
- HANA: "The wall. Load-bearing. Built to code. Hand me the square one."

**2. `s10-b2`**  image: `images/s10-b2.png` (new)  
*Face: high angle, looking up | triumphant open-mouth cheer, arms wide*

- NARR: The wall goes up down the middle of the king bed, pillow by pillow.
- HANA: "Beautiful. Impenetrable. Goodnight, neighbour."

**3. `s10-b3`**  image: `images/s10-b3.png` (reused from act2/s10-base.png)  
*Face: front, lying on her stomach on her elbows, chin in hands | teasing smile, feet kicked up*

- NARR: Dawn. Cobalt snowlight across the sheets. The pillow wall is on the floor, and neither of you remembers who moved it.
- NARR: Her feet are on your side. She is awake, and not moving them.
- HANA: "Morning. Don't look at the floor. The floor is a crime scene."

### Choice

- **safe**: YOU (safe): Rebuild the wall properly, pillow by pillow. "Truce. I'll stay on my side."  [T-3 C+2, pillow_wall_status = up]
- **sweet**: YOU (sweet): Leave it where it fell. "Whoever moved it can confess at breakfast."  [T+3 C+6, pillow_wall_status = fell]
- **bold**: YOU (bold): "Forget the wall. It's a terrible wall. No structural integrity."  [T+7 C+1, pillow_wall_status = never_built]

### After choosing SAFE

**4. `s10-safe-r`**  image: `images/s10-safe-r.png` (new)  
*Face: profile right | comic determined frown, rebuilding*

- YOU (safe): Rebuild the wall properly, pillow by pillow. "Truce. I'll stay on my side."  [T-3 C+2, pillow_wall_status = up]
- HANA: "Thank you. Very... architectural."

**5. `s10-safe-2`**  image: `images/s10-safe-2.png` (new)  
*Face: low angle, chin up | mock-impressed raised eyebrow, inspecting*

- She inspects the rebuilt wall like a building inspector.
- HANA: "Straight. Sturdy. Deeply unnecessary. I approve."

**6. `s10-safe-3`**  image: `images/s10-safe-3.png` (new)  
*Face: over the shoulder, looking back | sly wink over the pillow wall*

- NARR: She lies down on her side of the wall.
- HANA: "There. Stay on your side, architect." A pause. "The wall agrees."
- NARR: She dozes off again in a minute. You don't.

*Rejoins: Scene 10C: Morning in the Bathrobe.*

### After choosing SWEET

**7. `s10-sweet-r`**  image: `images/s10-sweet-r.png` (new)  
*Face: high angle, lying back, looking up | mock-innocent wide eyes, open mouth, arms spread*

- YOU (sweet): Leave it where it fell. "Whoever moved it can confess at breakfast."  [T+3 C+6, pillow_wall_status = fell]
- HANA: "Wasn't me." Her feet stay exactly where they are.

**8. `s10-sweet-2`**  image: `images/s10-sweet-2.png` (new)  
*Face: profile left | innocent whistling look, lips pursed*

- HANA: "Could have been the radiator. Radiators are known for this."

**9. `s10-sweet-3`**  image: `images/s10-sweet-3.png` (new)  
*Face: 3/4 right, head tilted | warm sleepy smile, soft eyes*

- She stretches and finally pulls her feet back, slowly.
- HANA: "Fine. If someone confesses, I'll split the blame. Fifty-fifty. Sixty-forty."

*Rejoins: Scene 10C: Morning in the Bathrobe.*

### After choosing BOLD

**10. `s10-bold-r`**  image: `images/s10-bold-r.png` (reused from act2/s10-choice-bold.png)  
*Face: 3/4, lying on side, finger to lips | sly amused smile*

- YOU (bold): "Forget the wall. It's a terrible wall. No structural integrity."  [T+7 C+1, pillow_wall_status = never_built]
- NARR: She considers the ceiling.
- HANA: "...Structurally, you're not wrong."

**11. `s10-bold-2`**  image: `images/s10-bold-2.png` (new)  
*Face: front, chin on fists | wicked grin, eyebrows up*

- HANA: "But it was a very pretty wall. I worked hard on it. You could at least pretend to mourn."

**12. `s10-bold-3`**  image: `images/s10-bold-3.png` (new)  
*Face: low angle, looking up | laughing, delighted, head tipped back*

- She kicks the fallen pillow further under the bed with her heel.
- HANA: "There. No evidence. Breakfast in an hour."

*Rejoins: Scene 10C: Morning in the Bathrobe.*

## Scene 10C: Morning in the Bathrobe

### Opening beats (tap to continue)

**1. `s10r-b1`**  image: `images/s10r-b1.png` (new bathrobe scene)  
*Face: profile right, arms stretched up | big sleepy stretch, eyes closed, content*

- NARR: 7:30 AM. She sits up, still in your ivory shirt, and finds a folded hotel bathrobe at the foot of the bed.
- HANA (stretching): "Oh, good. Armour."

**2. `s10r-b2`**  image: `images/s10r-b2.png` (new bathrobe scene)  
*Face: front, head tilted | mischievous grin, holding up the robe*

- NARR: She slips the bathrobe on over the shirt, one shoulder sliding free.
- HANA: "Don't get used to this. It's freezing in here, and you're staring."

**3. `s10r-b3`**  image: `images/s10r-b3.png` (new bathrobe scene)  
*Face: high angle, looking up | teasing bright smile, chin on knees*

- NARR: She curls up in the armchair by the window, knees to her chest, and pats the armrest.
- HANA: "Ten minutes before we have to be married in public. Sit. Or don't. Your loss."

### Choice

- **banter**: YOU (banter): "Armour? Who are you planning to fight, breakfast?"  [T+1 C+3]
- **sweet**: YOU (sweet): Sit on the armrest and gently pull the robe back up over her shoulder.  [T+3 C+6]
- **bold**: YOU (bold): "Ten minutes is a lot of time."  [T+7 C+1]

### After choosing BANTER

**4. `s10r-banter-r`**  image: `images/s10r-banter-r.png` (new bathrobe scene)  
*Face: over the shoulder, looking back | comic suspicious squint*

- YOU (banter): "Armour? Who are you planning to fight, breakfast?"  [T+1 C+3]
- HANA: "You, mostly."

**5. `s10r-banter-2`**  image: `images/s10r-banter-2.png` (new bathrobe scene)  
*Face: 3/4 left | triumphant laugh, pointing*

- NARR: She points at you with a sleeve-covered hand.
- HANA: "And I'm winning. Obviously."

*Rejoins: Scene 10B: Foggy Mirror.*

### After choosing SWEET

**6. `s10r-sweet-r`**  image: `images/s10r-sweet-r.png` (new bathrobe scene)  
*Face: low angle, chin up | soft surprised smile, blush*

- YOU (sweet): Sit on the armrest and gently pull the robe back up over her shoulder.  [T+3 C+6]
- HANA (softly): "...Thanks. Don't make it a thing."

**7. `s10r-sweet-2`**  image: `images/s10r-sweet-2.png` (new bathrobe scene)  
*Face: over the shoulder, looking back | small secret smile, playful*

- NARR: She turns away toward the window, then glances back over her shoulder at you.
- HANA: "That didn't happen."

*Rejoins: Scene 10B: Foggy Mirror.*

### After choosing BOLD

**8. `s10r-bold-r`**  image: `images/s10r-bold-r.png` (new bathrobe scene)  
*Face: 3/4 right, chin lowered | slow inviting smile, eyebrow raised*

- YOU (bold): "Ten minutes is a lot of time."  [T+7 C+1]
- HANA: "It's really not. Stop looking at me like that."

**9. `s10r-bold-2`**  image: `images/s10r-bold-2.png` (new bathrobe scene)  
*Face: front, looking up from under her lashes | flustered laugh, cheeks pink*

- NARR: She pulls the robe tight and laughs, cheeks pink.
- HANA: "Okay. Time's up. Sink. Now."

*Rejoins: Scene 10B: Foggy Mirror.*

## Scene 10B: Foggy Mirror

### Opening beats (tap to continue)

**1. `s10b-b1`**  image: `images/s10b-b1.png` (reused from act2/s10b-base.png)  
*Face: profile left, facing the mirror | mock-annoyed pout*

- NARR: Saturday, 8 AM. The bathroom mirror is half fogged. Two toothbrushes in a glass.
- HANA: "You're in my sink. There is one sink and you're in it."

**2. `s10b-b2`**  image: `images/s10b-b2.png` (new)  
*Face: 3/4 left, looking down | sleepy grumpy frown, pointing at the latch*

- NARR: She taps the bathroom latch, which is propped open with a slipper.
- HANA: "And this latch still sticks. Somebody should have knocked."

**3. `s10b-b3`**  image: `images/s10b-b3.png` (new)  
*Face: low angle, chin up | bright teasing grin, toothbrush raised*

- HANA: "Move over. I have a system. The system is me first."

### Choice

- **banter**: YOU (banter): Offer her the sink first, then steal her toothpaste.  [T+1 C+3]
- **sweet**: YOU (sweet): Draw a tiny sun in the fog on the mirror and leave it for her.  [T+2 C+6]
- **bold**: YOU (bold): "You look good in the morning. That's not a line, it's a complaint."  [T+6 C+1]

### After choosing BANTER

**4. `s10b-banter-r`**  image: `images/s10b-banter-r.png` (reused from act2/s10b-choice-banter.png)  
*Face: 3/4 left | playful scolding, pointing toothbrush*

- YOU (banter): Offer her the sink first, then steal her toothpaste.  [T+1 C+3]
- HANA: "Thief. Pretzel thief's apprentice." She bumps you with her hip to reach the tap.

**5. `s10b-banter-2`**  image: `images/s10b-banter-2.png` (new)  
*Face: over the shoulder, looking back | mock-outraged gasp, eyes wide*

- NARR: She turns and finds the toothpaste in your hand.
- HANA: "That's mine. That's the mint one. You could have brought your own toothpaste."

**6. `s10b-banter-3`**  image: `images/s10b-banter-3.png` (new)  
*Face: high angle, head bowed | giggling, squeezing toothpaste*

- She grabs it back and squeezes a stripe onto your brush instead.
- HANA: "There. Shared custody. Don't make it weird."

*Rejoins: Scene 11: Breakfast Hub.*

### After choosing SWEET

**7. `s10b-sweet-r`**  image: `images/s10b-sweet-r.png` (reused from act2/s10b-choice-sweet.png)  
*Face: 3/4 right, in the mirror | delighted smile at the drawn sun*

- YOU (sweet): Draw a tiny sun in the fog on the mirror and leave it for her.  [T+2 C+6]
- NARR: She looks at it, then draws a second one beside it.

**8. `s10b-sweet-2`**  image: `images/s10b-sweet-2.png` (new)  
*Face: profile right, facing mirror | playful concentration, tongue poking out*

- NARR: Her finger squeaks on the glass. Two suns, side by side.

**9. `s10b-sweet-3`**  image: `images/s10b-sweet-3.png` (new)  
*Face: front, chin lowered | shy pleased smile, blush*

- She steps back to look at them.
- HANA: "Yours is better. Don't let it go to your head."

*Rejoins: Scene 11: Breakfast Hub.*

### After choosing BOLD

**10. `s10b-bold-r`**  image: `images/s10b-bold-r.png` (reused from act2/s10b-choice-bold.png)  
*Face: 3/4, head tilted, close | playful smile, toothbrush*

- YOU (bold): "You look good in the morning. That's not a line, it's a complaint."  [T+6 C+1]
- HANA: "Complain quieter. I'm brushing." She is smiling around the toothbrush.

**11. `s10b-bold-2`**  image: `images/s10b-bold-2.png` (new)  
*Face: low angle, looking up | laughing, foam at the corner of her mouth*

- She tries to answer and can't. She laughs instead, and points at you with the brush.

**12. `s10b-bold-3`**  image: `images/s10b-bold-3.png` (new)  
*Face: over the shoulder, looking back | smug sideways glance, raised eyebrow*

- She rinses and straightens.
- HANA: "For the record, you look terrible in the morning. That's a compliment. Let's go eat."

*Rejoins: Scene 11: Breakfast Hub.*

## Scene 11: Breakfast Hub

### Opening beats (tap to continue)

**1. `s11-b1`**  image: `images/s11-b1.png` (new)  
*Face: profile right | curious raised eyebrow, looking around*

- NARR: The breakfast room. Snow-buried pines through the tall windows. Flights are pushed to Sunday.
- HANA: "Free breakfast for stranded newlyweds. This lie has benefits."

**2. `s11-b2`**  image: `images/s11-b2.png` (reused from act2/s11-base.png)  
*Face: front | caught-out wide eyes, guilty embarrassed smile*

- NARR: Odile arrives with a honeymoon basket 'for the happy couple'.
- ODILE: "Good morning. Did the happy couple sleep well?"

**3. `s11-b3`**  image: `images/s11-b3.png` (new)  
*Face: high angle, head bowed over the card | puzzled frown, reading*

- NARR: Odile sets down the 2 PM Couples' Itinerary: fireside hour, rooftop soak, a table at the bar.
- HANA (under her breath): "There's a schedule. For being married."

**4. `s11-b4`**  image: `images/s11-b4.png` (new)  
*Face: over the shoulder, looking back | conspiratorial whisper, hand hiding mouth*

- NARR: She tugs her coat sleeves down over the ivory shirt cuffs.
- HANA (whisper): "If she sees the shirt, she'll know it's yours. Pick something before she asks."

### Choice

- **ally (optional)**: YOU (ally, optional): Thank Odile for the basket and ask which part of the itinerary she'd pick.  [T+1 C+2, odile_ally = true]
- **cocky (optional)**: YOU (cocky, optional): Introduce Hana to the next table as your wife and get her surname wrong.  [T+2 C-5, lies_caught +1]
- **path A rooftop**: YOU (bold): "Rooftop soak. Let's give them a show."  [T+3 C+1, branch_path = A]
- **path B fireside**: YOU (sweet): "Fireside hour. Somewhere quiet, just us."  [T+1 C+4, branch_path = B]
- **path C bar**: YOU (banter): "The bar. And if Theo's there, let him watch."  [T+2 C+2, branch_path = C]

### After choosing ALLY (OPTIONAL)

**5. `s11-ally-r`**  image: `images/s11-ally-r.png` (reused from act2/s11-choice-ally.png)  
*Face: Odile 3/4 | Odile: pleased warm smile*

- YOU (ally, optional): Thank Odile for the basket and ask which part of the itinerary she'd pick.  [T+1 C+2, odile_ally = true]
- ODILE: "The fireside, dear. But nobody ever picks the fireside."

**6. `s11-ally-2`**  image: `images/s11-ally-2.png` (new)  
*Face: front, head tilted | Hana: surprised impressed smile*

- NARR: Odile moves on. Hana watches her go.
- HANA: "She likes you. She doesn't like anyone. I've been watching."

**7. `s11-ally-3`**  image: `images/s11-ally-3.png` (new)  
*Face: low angle, chin up | Hana: teasing grin, nudging*

- HANA: "Use your powers wisely. Now pick where we're pretending to be in love."
- NARR: Then choose a path.

*Then: the path A/B/C choice.*

### After choosing COCKY (OPTIONAL)

**8. `s11-cocky-r`**  image: `images/s11-cocky-r.png` (reused from act2/s11-choice-cocky.png)  
*Face: profile right | cold glare*

- YOU (cocky, optional): Introduce Hana to the next table as your wife and get her surname wrong.  [T+2 C-5, lies_caught +1]
- NARR: The table smiles. Hana does not. Odile writes something in the ledger.

**9. `s11-cocky-2`**  image: `images/s11-cocky-2.png` (new)  
*Face: 3/4 left | tight fake smile, eyes narrowed*

- HANA (through her teeth, smiling): "My surname. You had one job and a boarding pass with it on."

**10. `s11-cocky-3`**  image: `images/s11-cocky-3.png` (new)  
*Face: high angle, head bowed, hand on forehead | mortified, eyes shut*

- NARR: She sinks behind the menu until the next table looks away.
- HANA: "Pick an activity. Any activity. Far from here."
- NARR: Then choose a path.

*Then: the path A/B/C choice.*

### After choosing PATH A ROOFTOP

**11. `s11-pathA-r`**  image: `images/s11-pathA-r.png` (reused from act2/s11-choice-pathA.png)  
*Face: profile left | wary sideways glance*

- YOU (bold): "Rooftop soak. Let's give them a show."  [T+3 C+1, branch_path = A]
- HANA: "A show. Fine. But if there's steam, I'm blaming you."

**12. `s11-pathA-2`**  image: `images/s11-pathA-2.png` (new)  
*Face: front, chin lifted | daring confident smirk*

- HANA: "Rooftop it is. But I'm bringing the recorder, so if you say anything embarrassing, it's on tape."

**13. `s11-pathA-3`**  image: `images/s11-pathA-3.png` (new)  
*Face: low angle, looking up | excited grin, standing up*

- She stands and buttons her coat.
- HANA: "Two o'clock. Don't be late, husband."
- NARR: End of Act 2. Path A: the rooftop.

*End of Act 2 (to Act 3).*

### After choosing PATH B FIRESIDE

**14. `s11-pathB-r`**  image: `images/s11-pathB-r.png` (reused from act2/s11-choice-pathB.png)  
*Face: high angle, head bowed | hopeful soft smile*

- YOU (sweet): "Fireside hour. Somewhere quiet, just us."  [T+1 C+4, branch_path = B]
- HANA: "Quiet. Okay. I can do quiet. Probably."

**15. `s11-pathB-2`**  image: `images/s11-pathB-2.png` (new)  
*Face: profile right | gentle dreamy smile, looking out the window*

- She looks out at the snow.
- HANA: "A fire sounds good. My fingers still haven't forgiven the ice machine."

**16. `s11-pathB-3`**  image: `images/s11-pathB-3.png` (new)  
*Face: 3/4 left, head tilted | warm smile, wrapping hands around cup*

- HANA: "Two o'clock, by the fire. Bring a blanket. Bring two."
- NARR: End of Act 2. Path B: the library fireside.

*End of Act 2 (to Act 3).*

### After choosing PATH C BAR

**17. `s11-pathC-r`**  image: `images/s11-pathC-r.png` (new)  
*Face: front, chin on hand | suspicious narrowed stare, sly raised eyebrow*

- YOU (banter): "The bar. And if Theo's there, let him watch."  [T+2 C+2, branch_path = C]
- HANA: "Theo," she says flatly. "Of course you noticed Theo."

**18. `s11-pathC-2`**  image: `images/s11-pathC-2.png` (new)  
*Face: front, head tilted | sceptical raised eyebrow, arms crossed*

- HANA: "Why do you want Theo to watch? What are you planning?"

**19. `s11-pathC-3`**  image: `images/s11-pathC-3.png` (new)  
*Face: low angle, chin lifted | competitive grin*

- HANA: "Fine. The bar. If Theo wants a show, he can buy the drinks."
- NARR: End of Act 2. Path C: Theo's games room and the bar.

*End of Act 2 (to Act 3).*

## Images per playthrough

Expanded Act 2 with the two new bathrobe scenes: 56 images on a path that skips the optional Scene 11 beat, 59 on a path that takes it (46 / 49 before the bathrobe scenes were added; originally 18, or 19 with an optional Scene 11 choice; before counts each scene's base, its filler where there is one, and one choice image per scene).

- Scene 6: Ground Rules: 8 (before 3)
- Scene 7: Two Truths and a Lie: 7 (before 3)
- Scene 8: Steam: 6 (before 3)
- Scene 8B: The Hotel Bathrobe (new): 5
- Scene 9: The Zipper: 6 (before 3)
- Scene 10: Pillow Wall: 6 (before 2)
- Scene 10C: Morning in the Bathrobe (new): 5
- Scene 10B: Foggy Mirror: 6 (before 2)
- Scene 11: Breakfast Hub: 7, or 10 with the optional ally/cocky beat (before 2, or 3 with the optional)

Unique images in the expanded Act 2: 115 (30 reused from the original Act 2, 67 new for the expansion, 18 new for the bathrobe scenes). Plus 3 bathrobe video start frames, kept separately in `video-start-frames/`.

