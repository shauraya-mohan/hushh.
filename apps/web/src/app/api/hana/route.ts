import { NextResponse } from "next/server";
import { aiEnabled, askHana } from "@/lib/hana";
import { classifyTyped, cleanTyped } from "@/lib/classify";
import { INITIAL_FLAGS, beatChoices, story } from "@/story/engine";
import type { Flags } from "@/story/types";

export const runtime = "nodejs";
// The OpenAI call times out at 15s with one retry.
export const maxDuration = 35;

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

// Per-instance only. On Vercel each function instance keeps its own window, which is enough
// to stop one tab hammering the API; put a shared limiter in front if abuse shows up.
function rateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/** Keeps only known flags with the type the story uses. */
function cleanFlags(raw: unknown): Partial<Flags> {
  if (!raw || typeof raw !== "object") return {};
  const out: Record<string, unknown> = {};
  for (const [k, def] of Object.entries(INITIAL_FLAGS)) {
    const v = (raw as Record<string, unknown>)[k];
    if (typeof def === "boolean" && typeof v === "boolean") out[k] = v;
    else if (typeof def === "number" && typeof v === "number" && Number.isFinite(v)) out[k] = Math.max(0, Math.min(3, Math.round(v)));
    else if (def === null && typeof v === "string" && /^[a-z_]{1,20}$/i.test(v)) out[k] = v;
  }
  return out as Partial<Flags>;
}

export async function GET() {
  return NextResponse.json({ ai: aiEnabled() });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  // `scene` is the Act 1 request shape; it maps to that scene's choice beat.
  const legacyScene = Number(body.scene);
  const beatId = typeof body.beat === "string" ? body.beat : Number.isInteger(legacyScene) ? story.scenes[legacyScene - 1]?.choiceBeat : undefined;
  const beat = beatId ? story.beats[beatId] : undefined;
  if (!beat || !beat.choices) return NextResponse.json({ error: "invalid_beat" }, { status: 400 });
  const typed = cleanTyped(body.typed);
  if (!typed) return NextResponse.json({ error: "empty_line" }, { status: 400 });

  const pronouns = body.pronouns === "she" || body.pronouns === "he" ? body.pronouns : "they";
  const recent = Array.isArray(body.recent)
    ? body.recent
        .slice(-8)
        .map((l) => ({ speaker: cleanTyped((l as { speaker?: unknown })?.speaker, 20), text: cleanTyped((l as { text?: unknown })?.text, 240) }))
        .filter((l) => l.speaker && l.text)
    : [];

  const request = { beat: beat.id, typed, playerName: cleanTyped(body.playerName, 24) || undefined, pronouns, flags: cleanFlags(body.flags), recent } as const;
  if (rateLimited(ip)) {
    const allowed = beatChoices(beat).map((c) => c.key);
    return NextResponse.json({ branch: classifyTyped(typed, allowed), reply: null, source: "script", reason: "rate_limited" });
  }
  const result = await askHana(request);
  return NextResponse.json(result);
}
