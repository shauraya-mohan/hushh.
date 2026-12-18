import type { ChoiceKey } from "@/story/types";

// Offline mapping of a typed line onto the closest branch. Used when OPENAI_API_KEY
// is missing or the API call fails, so typed moves always keep the story moving.
const LEXICON: Record<ChoiceKey, RegExp[]> = {
  sweet: [
    /\b(glad|thank(s| you)?|sorry|care|safe|stay|listen|warm|sweet|gentle|kind|happy|lovely|beautiful|means? (a lot|it)|honest(ly)?|trust|promise|together|same room|with you|your (hand|smile|voice))\b/,
    /\b(i like (you|this|that)|you('re| are) (nice|kind|sweet|interesting|amazing|wonderful))\b/,
    /\b(hold (your|her) hand|take (your|her) hand|sit (with|by|next to)|let (you|her) answer)\b/,
  ],
  bold: [
    /\b(kiss|lips|closer|close to|bed|share (the )?bed|hot|sexy|gorgeous|cute|pretty|tonight|wife|husband|flip for|negotiate|dare|tease|teasing|want you|noticed you|your mouth|come here|make me)\b/,
    /\b(lean (in|closer)|pull (you|her) (in|close)|wink|grin|smirk)\b/,
  ],
  banter: [
    /\b(lol|haha|ha|joke|funny|lawyer|refund|pretzel|seriously|really\?|rude|unbelievable|airline|again|retake|score|rating|out of ten|cot|desk|whatever|fine)\b/,
    /\?\s*$/,
  ],
  ally: [/\b(odile|concierge|clerk|ma'?am|madam|how did you know|you knew|your (job|hotel|desk)|charming|compliment)\b/],
  cocky: [
    /\b(three years|3 years|talk over|actually it'?s|she'?s wrong|let me (handle|answer)|i'?ll handle|lie|bigger lie|louder|we('ve| have) been married|forever ago)\b/,
  ],
};

export function classifyTyped(text: string, allowed: ChoiceKey[]): ChoiceKey {
  const t = text.toLowerCase();
  const scores = new Map<ChoiceKey, number>();
  for (const key of allowed) {
    const patterns = LEXICON[key] ?? [];
    let score = 0;
    for (const re of patterns) {
      const g = new RegExp(re.source, "g");
      score += (t.match(g) ?? []).length;
    }
    if ((key === "ally" || key === "cocky") && score > 0) score += 1;
    scores.set(key, score);
  }
  let best: ChoiceKey = allowed.includes("banter") ? "banter" : allowed[0];
  let bestScore = 0;
  for (const key of allowed) {
    const s = scores.get(key) ?? 0;
    if (s > bestScore) {
      best = key;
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
