import { NextResponse } from "next/server";
import { aiEnabled, askHana } from "@/lib/hana";
import { classifyTyped, cleanTyped } from "@/lib/classify";
import { story } from "@/story/engine";

export const runtime = "nodejs";

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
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
  const scene = Number(body.scene);
  const typed = cleanTyped(body.typed);
  if (!Number.isInteger(scene) || scene < 1 || scene > story.scenes.length) {
    return NextResponse.json({ error: "invalid_scene" }, { status: 400 });
  }
  if (!typed) return NextResponse.json({ error: "empty_line" }, { status: 400 });

  const pronouns = body.pronouns === "she" || body.pronouns === "he" ? body.pronouns : "they";
  const recent = Array.isArray(body.recent)
    ? body.recent
        .slice(-8)
        .map((l) => ({ speaker: cleanTyped((l as { speaker?: unknown })?.speaker, 20), text: cleanTyped((l as { text?: unknown })?.text, 240) }))
        .filter((l) => l.speaker && l.text)
    : [];

  const request = { scene, typed, playerName: cleanTyped(body.playerName, 24) || undefined, pronouns, recent } as const;
  if (rateLimited(ip)) {
    const allowed = story.scenes[scene - 1].choices.map((c) => c.key);
    return NextResponse.json({ branch: classifyTyped(typed, allowed), reply: null, source: "script", reason: "rate_limited" });
  }
  const result = await askHana(request);
  return NextResponse.json(result);
}
