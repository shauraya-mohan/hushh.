import type { ChoiceKey } from "@/story/types";

// Offline mapping of a typed line onto the closest branch. Used when OPENAI_API_KEY
// is missing or the API call fails, so typed moves always keep the story moving.
const TONES: Record<"banter" | "sweet" | "bold", RegExp[]> = {
  sweet: [
    /\b(glad|thank(s| you)?|sorry|care|safe|stay|listen|warm|sweet|gentle|kind|happy|lovely|beautiful|means? (a lot|it)|honest(ly)?|trust|promise|together|same room|with you|your (hand|smile|voice)|wish|goodnight|sun|blanket)\b/,
    /\b(i like (you|this|that)|you('re| are) (nice|kind|sweet|interesting|amazing|wonderful))\b/,
    /\b(hold (your|her) hand|take (your|her) hand|sit (with|by|next to)|let (you|her) answer|take the shirt|it'?s (clean|warm))\b/,
  ],
  bold: [
    /\b(kiss|lips|closer|close to|bed|share (the )?bed|hot|sexy|gorgeous|cute|pretty|tonight|wife|husband|flip for|negotiate|dare|tease|teasing|want you|noticed you|your mouth|come here|make me|look good|forget the wall|show)\b/,
    /\b(lean (in|closer)|pull (you|her) (in|close)|wink|grin|smirk)\b/,
  ],
  banter: [
    /\b(lol|haha|ha|joke|funny|lawyer|refund|pretzel|seriously|really\?|rude|unbelievable|airline|again|retake|score|rating|out of ten|cot|desk|whatever|fine|toothpaste|rule|grudge|pun)\b/,
    /\?\s*$/,
  ],
};

const KEYS: Partial<Record<ChoiceKey, RegExp[]>> = {
  ally: [/\b(odile|concierge|clerk|ma'?am|madam|how did you know|you knew|your (job|hotel|desk)|charming|compliment|basket|itinerary)\b/],
  cocky: [
    /\b(three years|3 years|talk over|actually it'?s|she'?s wrong|let me (handle|answer)|i'?ll handle|lie|bigger lie|louder|we('ve| have) been married|forever ago|my wife|mrs\.?)\b/,
  ],
  observant: [/\b(ear ?cuff|tell|you touched|ticket|return|the lie (was|is)|lying|you lied|caught you|gave (it|yourself) away|noticed)\b/],
  respectful: [/\b(sorry|apologi[sz]e|my bad|didn'?t mean|eyes (closed|on the ceiling|shut)|back(ing)? out|leave you|privacy|knock|i'?ll go|close the door|look away)\b/],
  joke: [/\b(joke|pun|haha|lol|oops|whoops|steam|wrong door|room service|housekeeping|plot twist)\b/],
  lingered: [/\b(stare|staring|look(ing)? at you|can'?t look away|don'?t look away|keep looking|beautiful|wow|stay|lingering|hold (the|your) (look|gaze))\b/],
  safe: [/\b(rebuild|wall|pillow|boundar(y|ies)|goodnight|sleep|my side|your side|properly|keep it up|put it back)\b/],
  pathA: [/\b(roof|rooftop|hot ?tub|pool|soak|steam|swim|outside|snow|give them a show)\b/],
  pathB: [/\b(fire|fireside|library|quiet|books?|blanket|just us|alone|cosy|cozy|talk)\b/],
  pathC: [/\b(bar|theo|drinks?|games? room|cocktail|let him watch|pool table|darts)\b/],
  ruben: [/\b(ruben|bartender|what do you think|honestly|your take|be boring)\b/],
  secret: [/\b(bags?|suitcase|tokyo|voicemail|9 ?am|your mom|mother|secret|why two)\b/],
  honest: [/\b(honest|never pretend|which part|part of it|not sure how to say)\b/],
  allin: [/\b(not pretending|stopped pretending|all in|since the (zipper|bar)|no more pretend)\b/],
  heat: [/\b(shirt|walked out|want you|come here|don't talk|heat)\b/],
  dodge: [/\b(flights?|morning|later|ask me|two in the morning|joke|laugh)\b/],
};

const KEY_TONE: Record<ChoiceKey, "banter" | "sweet" | "bold"> = {
  banter: "banter",
  sweet: "sweet",
  bold: "bold",
  ally: "banter",
  cocky: "bold",
  observant: "banter",
  respectful: "banter",
  joke: "banter",
  safe: "banter",
  lingered: "bold",
  pathA: "bold",
  pathB: "sweet",
  pathC: "banter",
  ruben: "banter",
  secret: "sweet",
  honest: "banter",
  allin: "sweet",
  heat: "bold",
  dodge: "banter",
};

const count = (t: string, patterns: RegExp[] = []) => patterns.reduce((n, re) => n + (t.match(new RegExp(re.source, "g")) ?? []).length, 0);

export function classifyTyped(text: string, allowed: ChoiceKey[]): ChoiceKey {
  const t = text.toLowerCase();
  const toneScore = { banter: count(t, TONES.banter), sweet: count(t, TONES.sweet), bold: count(t, TONES.bold) };
  // A key's own words count double; plain tone keys also get their tone words.
  const score = (k: ChoiceKey) => (KEYS[k] ? count(t, KEYS[k]) * 2 + (["ally", "cocky"].includes(k) ? 0 : toneScore[KEY_TONE[k]] * 0.5) : toneScore[KEY_TONE[k]]);
  const optional = (k: ChoiceKey) => k === "ally" || k === "cocky";
  const fallback = allowed.find((k) => k === "banter") ?? allowed.find((k) => KEY_TONE[k] === "banter" && !optional(k)) ?? allowed.find((k) => !optional(k)) ?? allowed[0];
  let best = fallback;
  let bestScore = 0;
  for (const k of allowed) {
    const s = score(k);
    if (s > bestScore) {
      best = k;
      bestScore = s;
    }
  }
  return best;
}

export function cleanTyped(raw: unknown, max = 240): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}
