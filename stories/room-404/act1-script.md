# Room 404 - Act 1 expanded script

Scenes 1-5. Every tap moves to the next beat, and every beat has its own image. Each choice branch runs for its own extra beats, with its own images, before rejoining the next scene.

Images are in `images/`, named by beat id. Strips are in `strips/` (two parts per scene: opening beats, then the choice branches).

Locked looks: Hana (23) in the oversized charcoal overcoat, black mock-neck and oatmeal scarf, recorder strap, for Scenes 1-4; coat off in Room 404 (Scene 5). Odile and Theo as in the character references.

## Scene 1: Last Seat at the Bar

### Opening beats (tap to continue)

**1. `s01-b1`**  image: `images/s01-b1.png` (reused from act1/s01-base.png)  
*Face: 3/4 left, chin on hand | playful challenging smirk*

- NARR: You were gone eleven minutes. Your stool at the lounge bar is occupied.
- HANA: "You were gone eleven minutes. In airport time that's a divorce. I took the stool as part of the settlement."

**2. `s01-b2`**  image: `images/s01-b2.png` (new)  
*Face: profile right, head tipped up | dry unimpressed deadpan, one brow raised*

- HANA (nodding at your glass): "I ordered your drink. Wrong. On purpose. It's a personality test."
- YOU: "And?"
- HANA: "You haven't noticed it's wrong. That's a result."

**3. `s01-b3`**  image: `images/s01-b3.png` (new)  
*Face: front, head tilted | mischievous toothy grin, eyes sparkling*

- She tears the pretzel in half and keeps the bigger half.
- HANA: "Four out of ten for your small talk. You can try again after the pretzel."

### Choice

- **banter**: YOU (banter): "That's my pretzel too. I'm not leaving without a lawyer or a refund."  [T+2 C+3]
- **sweet**: YOU (sweet): "Keep the stool. I'll stand if you tell me what you're drinking to."  [T+1 C+6]
- **bold**: YOU (bold): "You could just ask me to share. It's warmer if we sit closer."  [T+7 C+1]

### After choosing BANTER

**4. `s01-banter-r`**  image: `images/s01-banter-r.png` (reused from act1/s01-choice-banter.png)  
*Face: profile left, head tilted up | mock-stern pout*

- YOU (banter): "That's my pretzel too. I'm not leaving without a lawyer or a refund."  [T+2 C+3]
- HANA: "A lawyer. Cute. Sit. You get half the stool and none of the pretzel."

**5. `s01-banter-2`**  image: `images/s01-banter-2.png` (new)  
*Face: high angle, head bowed, looking down | comic outraged scowl, nose scrunched*

- You sit on the half stool and reach for the pretzel anyway.
- HANA: "Half the stool. I said half. Your elbow is annexing territory."

**6. `s01-banter-3`**  image: `images/s01-banter-3.png` (new)  
*Face: over the shoulder, looking back | wicked triumphant grin*

- HANA: "Fine. Refund denied. But I'll let you appeal." She slides the smaller half across without looking.
- NARR: Outside, the departures board flickers. Every line is about to turn red.

*Rejoins: Scene 2: Cancelled.*

### After choosing SWEET

**7. `s01-sweet-r`**  image: `images/s01-sweet-r.png` (reused from act1/s01-choice-sweet.png)  
*Face: high angle, head bowed, looking down at drink | soft shy blush, small smile*

- YOU (sweet): "Keep the stool. I'll stand if you tell me what you're drinking to."  [T+1 C+6]
- HANA: "Cancelled flights. And a person who might be interesting. Jury's still out."

**8. `s01-sweet-2`**  image: `images/s01-sweet-2.png` (new)  
*Face: low angle, chin lifted, looking up | surprised warm laugh, delighted*

- YOU: "Then I'll wait for the verdict."
- HANA (laughing): "Nobody waits for the verdict. They argue. You're terrible at this."

**9. `s01-sweet-3`**  image: `images/s01-sweet-3.png` (new)  
*Face: 3/4 right | gentle curious half-smile, head tilted*

- She nudges the stool a fraction toward the empty space beside her.
- HANA: "Sit. Deliberations go faster with snacks."
- NARR: Outside, the departures board flickers.

*Rejoins: Scene 2: Cancelled.*

### After choosing BOLD

**10. `s01-bold-r`**  image: `images/s01-bold-r.png` (reused from act1/s01-choice-bold.png)  
*Face: low angle, 3/4, chin tucked | sly daring smirk*

- YOU (bold): "You could just ask me to share. It's warmer if we sit closer."  [T+7 C+1]
- HANA: "Closer. Okay. Eight inches. Don't make it weird, I can see your face."

**11. `s01-bold-2`**  image: `images/s01-bold-2.png` (new)  
*Face: front | flustered indignant glare, blushing, finger pointed*

- You sit. She measures the gap between you with two fingers.
- HANA: "That's seven. I said eight. Bad faith negotiation."

**12. `s01-bold-3`**  image: `images/s01-bold-3.png` (new)  
*Face: profile right, looking away | hiding a smile, embarrassed, eyes lowered*

- She turns to the window, ears pink.
- HANA: "Even the blizzard is more subtle than you. Barely."
- NARR: Outside, the departures board flickers.

*Rejoins: Scene 2: Cancelled.*

## Scene 2: Cancelled

### Opening beats (tap to continue)

**1. `s02-b1`**  image: `images/s02-b1.png` (reused from act1/s02-base.png)  
*Face: front | wide-eyed gasp, excited*

- NARR: Gate 12. Every screen flips red. CANCELLED. Two hundred people rush one desk.
- HANA: "Don't run. Everyone runs. That desk isn't going anywhere in the next four minutes."

**2. `s02-b2`**  image: `images/s02-b2.png` (reused from act1/s02-filler-luggage-tag.png)  
*Face: over the shoulder, looking back | cool daring sideways glance*

- NARR: She hauls two enormous suitcases for what she calls 'a quick gig'. One has a red-and-white luggage tag: NRT. Tokyo.
- YOU: "Quick gig?"
- HANA: "Quick is a mindset."

**3. `s02-b3`**  image: `images/s02-b3.png` (new)  
*Face: profile left, eyes closed | serene, focused listening, lips slightly parted*

- She sits back down and lifts the small black recorder toward the crowd.
- HANA: "This is what I call room tone, but angrier: two hundred people finding out they have nowhere to go."

**4. `s02-b4`**  image: `images/s02-b4.png` (new)  
*Face: low angle, chin up, looking down at viewer | challenging sly grin*

- She turns the recorder toward your face.
- HANA: "Say something true. The room is loud enough to hide it."

### Choice

- **banter**: YOU (banter): "True thing: I've been cancelled on by better airlines than this. Four times."  [T+1 C+3]
- **sweet**: YOU (sweet): "True thing: I'm glad the one person still sitting is you."  [T+2 C+6]
- **bold**: YOU (bold): "True thing: I noticed you before the pretzel."  [T+6 C+1]

### After choosing BANTER

**5. `s02-banter-r`**  image: `images/s02-banter-r.png` (reused from act1/s02-choice-banter.png)  
*Face: 3/4 right | big open laugh, eyes squeezed*

- YOU (banter): "True thing: I've been cancelled on by better airlines than this. Four times."  [T+1 C+3]
- HANA: "Four. You're collecting them." She taps the recorder. "Saved."

**6. `s02-banter-2`**  image: `images/s02-banter-2.png` (new)  
*Face: high angle, head bowed | smug satisfied little smile, tongue poking out*

- She types a file name with her thumb.
- HANA: "File name: cancelled-lawyer. Don't worry, I won't play it in court."

**7. `s02-banter-3`**  image: `images/s02-banter-3.png` (new)  
*Face: over the shoulder, looking back | wry knowing smirk*

- She stands and grabs both suitcases.
- HANA: "Come on. They're sorting people fast at that desk, and I refuse to sleep on a cot at the gate."

*Rejoins: Scene 3: Tell Them We're Together.*

### After choosing SWEET

**8. `s02-sweet-r`**  image: `images/s02-sweet-r.png` (reused from act1/s02-choice-sweet.png)  
*Face: high angle, head bowed | shy touched smile, blushing, biting lip*

- YOU (sweet): "True thing: I'm glad the one person still sitting is you."  [T+2 C+6]
- NARR: She looks at the recorder, then at you.
- HANA: "...That's going in the good folder."

**9. `s02-sweet-2`**  image: `images/s02-sweet-2.png` (new)  
*Face: 3/4 left | embarrassed flustered protest, blushing, hand raised*

- HANA: "You can't just say that into a microphone. That's how evidence happens."

**10. `s02-sweet-3`**  image: `images/s02-sweet-3.png` (new)  
*Face: low angle, looking up | soft dreamy smile, eyes gentle*

- She zips the recorder into her coat pocket, carefully.
- HANA: "Good folder. Don't make me regret the filing system." She stands. "Desk. Now. Before all the hotel rooms are gone."

*Rejoins: Scene 3: Tell Them We're Together.*

### After choosing BOLD

**11. `s02-bold-r`**  image: `images/s02-bold-r.png` (reused from act1/s02-choice-bold.png)  
*Face: 3/4 left, sideways glance | knowing impressed smirk*

- YOU (bold): "True thing: I noticed you before the pretzel."  [T+6 C+1]
- HANA: "Bold, coming from someone whose pretzel I just stole." She doesn't move the recorder away.

**12. `s02-bold-2`**  image: `images/s02-bold-2.png` (new)  
*Face: profile left | delighted suppressed giggle, eyes closed*

- The recorder stays right where it is, between you.
- HANA: "Say it again. I'll pretend I didn't save it twice."

**13. `s02-bold-3`**  image: `images/s02-bold-3.png` (new)  
*Face: front | mock-suspicious narrowed eyes, playful*

- She stands, hauling the bags, and points the recorder at you one last time.
- HANA: "For the record: I'm watching you, pretzel thief."

*Rejoins: Scene 3: Tell Them We're Together.*

## Scene 3: Tell Them We're Together

### Opening beats (tap to continue)

**1. `s03-b1`**  image: `images/s03-b1.png` (reused from act1/s03-base.png)  
*Face: profile right | urgent conspiratorial fake-sweet grin*

- NARR: Airline desk. Only partner vouchers get the last hotel beds. Solo travellers get cots at the gate.
- NARR: Hana has your sleeve in a fist and has not looked at you once.

**2. `s03-b2`**  image: `images/s03-b2.png` (new)  
*Face: 3/4, head tilted and leaned in close | mischievous whisper, lips parted*

- HANA (whispering, close): "Babe. Tell the nice lady what we promised each other at the airport. Slowly. With feeling."

**3. `s03-b3`**  image: `images/s03-b3.png` (new)  
*Face: profile left | strained nervous fake-sweet smile*

- AGENT: "Partner vouchers only, I'm afraid. Are you two together?"
- HANA (through her teeth, smiling): "He's shy. It's adorable. It's also our anniversary trip. Allegedly."

### Choice

- **banter**: YOU (banter): "We promised never to book the last flight of the night. Again."  [T+2 C+3]
- **sweet**: YOU (sweet): "We promised we'd go anywhere, as long as we end up in the same room."  [T+3 C+6]
- **bold**: YOU (bold): "That I'd stop teasing you in public. Obviously I lied."  [T+7 C+0]

### After choosing BANTER

**4. `s03-banter-r`**  image: `images/s03-banter-r.png` (reused from act1/s03-choice-banter.png)  
*Face: front, head tilted | delighted bright laugh*

- YOU (banter): "We promised never to book the last flight of the night. Again."  [T+2 C+3]
- HANA: "Again. Good. He's improvising. I love him, apparently."

**5. `s03-banter-2`**  image: `images/s03-banter-2.png` (new)  
*Face: profile left | comic exasperated eye-roll, sighing*

- AGENT: "Again? You two do this often?"
- HANA: "Every year. He says it's romantic. I say it's a scheduling disorder."

**6. `s03-banter-3`**  image: `images/s03-banter-3.png` (new)  
*Face: over the shoulder, looking back | smug pleased grin*

- The agent laughs and slides two vouchers across. Same hotel.
- HANA (under her breath): "See? We're very convincing. Don't let it go to your head."

*Rejoins: Scene 4: The Check-In Whisper.*

### After choosing SWEET

**7. `s03-sweet-r`**  image: `images/s03-sweet-r.png` (reused from act1/s03-choice-sweet.png)  
*Face: high angle, head bowed, looking down at hands | quiet surprised tender, lips parted*

- YOU (sweet): "We promised we'd go anywhere, as long as we end up in the same room."  [T+3 C+6]
- NARR: She quietly lets go of your sleeve and takes your hand instead, as if she has been thinking about it.

**8. `s03-sweet-2`**  image: `images/s03-sweet-2.png` (new)  
*Face: 3/4 right | soft startled blush, eyes wide and gentle*

- AGENT: "That's lovely. How long have you two been together?"
- HANA (quietly): "...Long enough to know he means it."

**9. `s03-sweet-3`**  image: `images/s03-sweet-3.png` (new)  
*Face: low angle, looking up | big joyful open-mouthed laugh*

- She takes the vouchers with her free hand and doesn't let go of yours.
- HANA: "Same room. You said it first. I'm holding you to it."

*Rejoins: Scene 4: The Check-In Whisper.*

### After choosing BOLD

**10. `s03-bold-r`**  image: `images/s03-bold-r.png` (reused from act1/s03-choice-bold.png)  
*Face: over the shoulder, looking back | dangerous sweet smile, narrowed eyes*

- YOU (bold): "That I'd stop teasing you in public. Obviously I lied."  [T+7 C+0]
- HANA: Her smile stays and her grip does not. "Later. You'll pay for that later."

**11. `s03-bold-2`**  image: `images/s03-bold-2.png` (new)  
*Face: profile right, chin lifted | wicked delighted grin*

- Her nails press into your sleeve, just enough.
- HANA (sweetly, to the agent): "He's a menace. I married him anyway."

**12. `s03-bold-3`**  image: `images/s03-bold-3.png` (new)  
*Face: high angle, chin lowered, eyes up | sultry challenging stare*

- She takes the vouchers and leans close one more time.
- HANA (whisper): "Later is soon. Start thinking of an apology."

*Rejoins: Scene 4: The Check-In Whisper.*

## Scene 4: The Check-In Whisper

### Opening beats (tap to continue)

**1. `s04-b1`**  image: `images/s04-b1.png` (reused from act1/s04-base.png)  
*Face: 3/4, hand by mouth | mischievous whisper, suppressed laugh*

- NARR: The mountain hotel. Snow at the revolving door. Hana leans in at the front desk.
- HANA (whisper): "Same story. We're married. You're very lucky. Try to look lucky."

**2. `s04-theo`**  image: `images/s04-theo.png` (reused from act1/s04-theo-cameo.png)  
*Face: Theo, 3/4 | Theo: faint knowing smirk*

- NARR: By the lobby fireplace, a blond man in a camel coat looks up, clocks Hana, and raises his whiskey glass with a faint smirk before heading upstairs. Theo.

**3. `s04-mirror`**  image: `images/s04-mirror.png` (reused from act1/s04-filler-mirror.png)  
*Face: mirror reflection, 3/4 | Odile suspicious; Hana nervous glance*

- NARR: In the tall mirror behind the counter, the night concierge is watching.

**4. `s04-b4`**  image: `images/s04-b4.png` (new)  
*Face: low angle, chin lifted | Odile: dry skeptical, eyebrow over glasses*

- ODILE: "Welcome. One room left, and it's the honeymoon suite. How long have you two been married?"

**5. `s04-b5`**  image: `images/s04-b5.png` (new)  
*Face: front | caught-out panicked wide eyes, frozen smile*

- NARR: You both answer at once. Hana says one year. You say three.
- HANA (whisper, frozen smile): "Fix it. Fix it right now."

### Choice

- **banter**: YOU (banter): Invent an anniversary date on the spot.  [T+2 C+3]
- **sweet**: YOU (sweet): Let her answer for both of you and slide your hand over hers.  [T+3 C+6]
- **ally**: YOU (ally): Ask Odile whether she gives every couple the honeymoon suite, or just the convincing ones.  [T+1 C+3]
- **cocky**: YOU (cocky): Squeeze her hand and talk over her, even though your answers don't match.  [T+2 C-5, lies_caught +1]

### After choosing BANTER

**6. `s04-banter-r`**  image: `images/s04-banter-r.png` (reused from act1/s04-choice-banter.png)  
*Face: profile right | comic concentration, mouthing a date*

- YOU (banter): Invent an anniversary date on the spot.  [T+2 C+3]
- NARR: Hana mouths the date back at you so she won't forget it. Odile writes it down. Of course she does.

**7. `s04-banter-2`**  image: `images/s04-banter-2.png` (new)  
*Face: high angle, head bowed | guilty sheepish grimace*

- ODILE: "March fourteenth. How sweet."
- HANA (whisper): "March fourteenth. Great. Now I have to remember it forever."

**8. `s04-banter-3`**  image: `images/s04-banter-3.png` (new)  
*Face: over the shoulder, looking back | amused relieved grin*

- Odile slides one key card across with two fingers. "Room 404. Enjoy the honeymoon."
- HANA (under her breath): "One key. Of course one key."

*Rejoins: Scene 5: Door Shuts.*

### After choosing SWEET

**9. `s04-sweet-r`**  image: `images/s04-sweet-r.png` (reused from act1/s04-choice-sweet.png)  
*Face: high angle, head bowed, looking at hands | shy blush, soft*

- YOU (sweet): Let her answer for both of you and slide your hand over hers.  [T+3 C+6]
- NARR: She answers perfectly, and doesn't move her hand.

**10. `s04-sweet-2`**  image: `images/s04-sweet-2.png` (new)  
*Face: 3/4 left | surprised soft laugh, touched*

- ODILE: "And who proposed?"
- HANA: "He did. Badly. In an airport." She glances at your hand on hers. "It worked anyway."

**11. `s04-sweet-3`**  image: `images/s04-sweet-3.png` (new)  
*Face: profile right | quiet tender smile, eyes lowered*

- Odile slides one key card across. "Room 404. Enjoy the honeymoon."
- HANA (quietly): "She believes us. I almost believe us."

*Rejoins: Scene 5: Door Shuts.*

### After choosing ALLY

**12. `s04-ally-r`**  image: `images/s04-ally-r.png` (reused from act1/s04-choice-ally.png)  
*Face: Odile 3/4 | Odile: rare amused pleased smile*

- YOU (ally): Ask Odile whether she gives every couple the honeymoon suite, or just the convincing ones.  [T+1 C+3]
- NARR: Odile's mouth twitches.
- ODILE: "I know everything here, dear. But I like that you asked."

**13. `s04-ally-2`**  image: `images/s04-ally-2.png` (new)  
*Face: front, head tilted | Hana impressed delighted grin*

- HANA (whisper): "Did you just charm the concierge? That's not allowed. That's my job."

**14. `s04-ally-3`**  image: `images/s04-ally-3.png` (new)  
*Face: low angle, looking up | Odile: knowing wink over glasses*

- Odile slides one key card across. "Room 404. Enjoy the honeymoon. And congratulations on the charm."
- NARR: She winks. Odile does not seem like someone who winks.

*Rejoins: Scene 5: Door Shuts.*

### After choosing COCKY

**15. `s04-cocky-r`**  image: `images/s04-cocky-r.png` (reused from act1/s04-choice-cocky.png)  
*Face: 3/4 left | frozen polite smile, quiet warning glare*

- YOU (cocky): Squeeze her hand and talk over her, even though your answers don't match.  [T+2 C-5, lies_caught +1]
- NARR: Odile's pen pauses. Hana's smile goes very still.

**16. `s04-cocky-2`**  image: `images/s04-cocky-2.png` (new)  
*Face: profile left | Odile: cold suspicious stare*

- ODILE: "One year, or three? I'll write down whichever one you agree on."
- NARR: She writes down both.

**17. `s04-cocky-3`**  image: `images/s04-cocky-3.png` (new)  
*Face: high angle, head bowed | Hana mortified, eyes shut, pinching nose*

- Odile slides one key card across. "Room 404. Enjoy the honeymoon."
- HANA (whisper): "Three years. We are going to talk about three years."

*Rejoins: Scene 5: Door Shuts.*

## Scene 5: Door Shuts

### Opening beats (tap to continue)

**1. `s05-b1`**  image: `images/s05-b1.png` (reused from act1/s05-base.png)  
*Face: front, chin lifted | comic surprise, finger up*

- NARR: Room 404. One king bed. The radiator knocks. She points at the bathroom door.
- HANA: "That latch sticks. I'm telling you now so later you can't say I didn't."

**2. `s05-b2`**  image: `images/s05-b2.png` (new)  
*Face: profile left | suspicious narrowed squint at the bed*

- She drops her bags and looks at the bed for a long moment.
- HANA: "One bed. King. Very confident of them."

**3. `s05-b3`**  image: `images/s05-b3.png` (new)  
*Face: high angle, head bowed | calm focused concentration*

- She sits on the edge of the bed, sets the recorder down, and presses record.
- HANA: "Room tone. Forty seconds. I like to hear what a room sounds like when nobody's talking."

### Choice

- **banter**: YOU (banter): "Should I be quiet, or is talking part of it?"  [T+1 C+3]
- **sweet**: YOU (sweet): Sit on the floor by the radiator and just listen with her.  [T+2 C+6]
- **bold**: YOU (bold): "One bed. Want to negotiate, or flip for it?"  [T+7 C+1]

### After choosing BANTER

**4. `s05-banter-r`**  image: `images/s05-banter-r.png` (reused from act1/s05-choice-banter.png)  
*Face: 3/4 | amused instructive grin*

- YOU (banter): "Should I be quiet, or is talking part of it?"  [T+1 C+3]
- HANA: "Talking is part of it, at first. Rooms sound different once people stop performing."

**5. `s05-banter-2`**  image: `images/s05-banter-2.png` (new)  
*Face: over the shoulder from behind | playful wink, finger to lips*

- HANA: "But not for forty seconds. Shh. Starting now."

**6. `s05-banter-3`**  image: `images/s05-banter-3.png` (new)  
*Face: front | bursting suppressed laugh, cheeks puffed*

- NARR: Twelve seconds in, the radiator bangs like a gunshot. You both jump.
- HANA (mouthing): "That doesn't count."

**7. `s05-banter-4`**  image: `images/s05-banter-4.png` (new)  
*Face: low angle, chin up | mock-stern frown, eyebrow raised*

- The forty seconds end. She clicks stop.
- HANA: "Four out of ten. You breathe loud. Retake tomorrow."
- NARR: End of Act 1.

*Rejoins: end of Act 1 (to Act 2).*

### After choosing SWEET

**8. `s05-sweet-r`**  image: `images/s05-sweet-r.png` (reused from act1/s05-choice-sweet.png)  
*Face: high angle, head tipped back, eyes closed | peaceful content smile*

- YOU (sweet): Sit on the floor by the radiator and just listen with her.  [T+2 C+6]
- NARR: She slides the recorder a little closer to you. The forty seconds run long.

**9. `s05-sweet-2`**  image: `images/s05-sweet-2.png` (new)  
*Face: 3/4 right | gentle wondering smile, eyes open soft*

- NARR: The radiator ticks. Snow on the glass. Her shoulder finds the wall beside yours.
- HANA (whisper): "Hear that? That's the building settling. It's my favourite sound."

**10. `s05-sweet-3`**  image: `images/s05-sweet-3.png` (new)  
*Face: profile left | wistful faraway look*

- HANA: "I record every room I sleep in. So I can go back." She stops, like she said too much.

**11. `s05-sweet-4`**  image: `images/s05-sweet-4.png` (new)  
*Face: front, head tilted | shy small smile, blush*

- She clicks stop, and doesn't move the recorder back.
- HANA: "Fifty-two seconds. I'm counting it."
- NARR: End of Act 1.

*Rejoins: end of Act 1 (to Act 2).*

### After choosing BOLD

**12. `s05-bold-r`**  image: `images/s05-bold-r.png` (reused from act1/s05-choice-bold.png)  
*Face: 3/4 right, leaning forward | competitive cocky grin*

- YOU (bold): "One bed. Want to negotiate, or flip for it?"  [T+7 C+1]
- HANA: "Negotiate. I'm very good at negotiating." She pats the bed like a chessboard.

**13. `s05-bold-2`**  image: `images/s05-bold-2.png` (new)  
*Face: profile right | sly plotting smirk, finger on chin*

- HANA: "Opening offer: you get the floor, I get the bed, and you get to feel noble about it."

**14. `s05-bold-3`**  image: `images/s05-bold-3.png` (new)  
*Face: over the shoulder, looking back | daring raised eyebrow, lip bite*

- YOU: "Counteroffer."
- HANA: "Go on. The recorder's running. Make it good."

**15. `s05-bold-4`**  image: `images/s05-bold-4.png` (new)  
*Face: high angle, looking up | amused laughing disbelief*

- The forty seconds end mid-negotiation.
- HANA: "To be continued. Terms pending. Don't get comfortable on my side."
- NARR: End of Act 1.

*Rejoins: end of Act 1 (to Act 2).*

## Images per playthrough

Expanded Act 1: 34 to 34 images on any path (before: about 10-13, counting bases, fillers, the Theo cameo and one reaction per scene).

- Scene 1: Last Seat at the Bar: 6
- Scene 2: Cancelled: 7
- Scene 3: Tell Them We're Together: 6
- Scene 4: The Check-In Whisper: 8
- Scene 5: Door Shuts: 7
