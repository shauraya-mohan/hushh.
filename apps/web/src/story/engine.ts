import storyJson from "./room-404.json";
import type { Act, Beat, Choice, ChoiceKey, ChoiceRecord, Effects, Flags, Line, PlayState, Scene, Stats, Story } from "./types";

export const story = storyJson as unknown as Story;

export const INITIAL_FLAGS: Flags = {
  washroom_reaction: null,
  pillow_wall_status: null,
  borrowed_shirt: false,
  odile_ally: false,
  branch_path: null,
  theo_challenged: null,
  bar_kiss_bluff: null,
  learned_real_secret: false,
  stand_off_answer: null,
  lies_caught: 0,
  noticed_ticket_lie: false,
  ruben_hint: false,
  fireside_confided: false,
  rooftop_tease: false,
  blanket_shared: false,
};

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

function fresh(beatId: string, now: number): PlayState {
  return {
    version: 2,
    beatId,
    stats: { ...story.initialStats },
    flags: { ...INITIAL_FLAGS },
    choices: {},
    path: [beatId],
    overrides: {},
    rewind: [],
    actBreak: null,
    finished: false,
    startedAt: now,
    updatedAt: now,
  };
}

export function newGame(now = Date.now()): PlayState {
  return fresh(story.start, now);
}

export function getBeat(id: string): Beat {
  const b = story.beats[id];
  if (!b) throw new Error(`Unknown beat ${id}`);
  return b;
}

export function getScene(n: number): Scene {
  const s = story.scenes[n - 1];
  if (!s) throw new Error(`Unknown scene ${n}`);
  return s;
}

export function getAct(n: number): Act {
  const a = story.acts.find((x) => x.n === n);
  if (!a) throw new Error(`Unknown act ${n}`);
  return a;
}

export const lastAct = story.acts[story.acts.length - 1].n;

export function beatLines(state: PlayState, beat: Beat): Line[] {
  return state.overrides[beat.id] ?? beat.lines;
}

/** Choices on offer at this beat, in script order. */
export function beatChoices(beat: Beat): Choice[] {
  if (!beat.choices) return [];
  const scene = getScene(beat.scene);
  return beat.choices.map((k) => {
    const c = scene.choices.find((x) => x.key === k);
    if (!c) throw new Error(`Scene ${scene.label} has no ${k} choice`);
    return c;
  });
}

export function applyEffects(stats: Stats, flags: Flags, effects: Effects): { stats: Stats; flags: Flags } {
  const nextFlags: Flags = { ...flags };
  for (const [k, v] of Object.entries(effects.flags)) {
    const key = k as keyof Flags;
    if (key === "lies_caught") nextFlags.lies_caught = clamp(flags.lies_caught + Number(v), 0, 3);
    else (nextFlags as unknown as Record<string, unknown>)[key] = v;
  }
  return {
    stats: {
      tension: clamp(stats.tension + effects.tension, 0, 100),
      connection: clamp(stats.connection + effects.connection, 0, 100),
    },
    flags: nextFlags,
  };
}

/** Tap to continue. No-op on choice beats and while an act card is up. */
export function advance(state: PlayState, now = Date.now()): PlayState {
  const beat = getBeat(state.beatId);
  if (beat.choices || state.actBreak !== null || state.finished) return state;
  if (beat.actEnd) {
    return { ...state, actBreak: beat.actEnd, finished: beat.actEnd === lastAct || !beat.next, updatedAt: now };
  }
  if (!beat.next) return state;
  return { ...state, beatId: beat.next, path: [...state.path, beat.next], updatedAt: now };
}

/** From the act card into the first beat of the next act. Stats and flags carry over. */
export function continueToNextAct(state: PlayState, now = Date.now()): PlayState {
  const beat = getBeat(state.beatId);
  if (state.actBreak === null || state.finished || !beat.next) return state;
  return { ...state, beatId: beat.next, path: [...state.path, beat.next], actBreak: null, updatedAt: now };
}

export interface ChooseOptions {
  typed?: string;
  /** Lines to show on the branch's first beat instead of the scripted ones. */
  replyLines?: Line[];
  source?: "ai" | "script";
}

export function choose(state: PlayState, key: ChoiceKey, opts: ChooseOptions = {}, now = Date.now()): PlayState {
  const beat = getBeat(state.beatId);
  if (!beat.choices) throw new Error(`Beat ${beat.id} is not a choice point`);
  const choice = beatChoices(beat).find((c) => c.key === key);
  if (!choice) throw new Error(`Beat ${beat.id} does not offer ${key}`);
  const { rewind: _omit, ...snapshot } = state;
  const { stats, flags } = applyEffects(state.stats, state.flags, choice.effects);
  const overrides = { ...state.overrides };
  if (opts.typed) {
    const youLine: Line = { kind: "you", speaker: "You", text: opts.typed, typed: true };
    const rest = opts.replyLines ?? getBeat(choice.next).lines.filter((l) => !l.echo);
    overrides[choice.next] = [youLine, ...rest];
  } else {
    delete overrides[choice.next];
  }
  const record: ChoiceRecord = { key, scene: beat.scene, ...(opts.typed ? { typed: opts.typed, source: opts.source ?? "script" } : {}) };
  return {
    ...state,
    beatId: choice.next,
    stats,
    flags,
    overrides,
    choices: { ...state.choices, [beat.id]: record },
    path: [...state.path, choice.next],
    rewind: [...state.rewind, snapshot],
    updatedAt: now,
  };
}

export function rewindMove(state: PlayState, now = Date.now()): PlayState {
  const prev = state.rewind[state.rewind.length - 1];
  if (!prev) return state;
  return { ...prev, rewind: state.rewind.slice(0, -1), updatedAt: now };
}

/** Back to the first beat of an act with the stats and flags the player carried into it. */
export function replayAct(state: PlayState, actN: number, now = Date.now()): PlayState {
  const act = getAct(actN);
  if (actN === story.acts[0].n) return newGame(now);
  const i = state.rewind.findIndex((r) => getBeat(r.beatId).act === actN);
  if (i === -1) return state;
  const snap = state.rewind[i];
  const cut = snap.path.lastIndexOf(act.start);
  return {
    ...snap,
    beatId: act.start,
    path: cut === -1 ? [...snap.path, act.start] : snap.path.slice(0, cut + 1),
    rewind: state.rewind.slice(0, i),
    actBreak: null,
    finished: false,
    updatedAt: now,
  };
}

/** The picks made in a scene, oldest first. */
export function sceneChoices(state: PlayState, sceneN: number): ChoiceRecord[] {
  return Object.values(state.choices).filter((c) => c.scene === sceneN);
}

/** Scene position inside its act: Scene 10B is the 8th of Act 2's 9. */
export function actPosition(sceneN: number): { act: Act; index: number; count: number } {
  const act = getAct(getScene(sceneN).act);
  return { act, index: act.scenes.indexOf(sceneN) + 1, count: act.scenes.length };
}

/** Beats in the scene for the chosen path, and how far along the player is, for the progress bar. */
export function sceneProgress(state: PlayState): { scene: number; done: number; total: number } {
  const beat = getBeat(state.beatId);
  const scene = getScene(beat.scene);
  const picks = sceneChoices(state, scene.n);
  const main = scene.choices.filter((c) => !c.optional);
  const chosenMain = picks.find((p) => main.some((c) => c.key === p.key));
  const chosenSide = picks.find((p) => !main.some((c) => c.key === p.key));
  const len = (k: ChoiceKey) => scene.branchBeats[k] ?? 3;
  const mainLen = chosenMain ? len(chosenMain.key) : Math.max(...main.map((c) => len(c.key)));
  const total = scene.openingBeats + mainLen + (chosenSide ? len(chosenSide.key) : 0);
  const done = state.path.filter((id) => id !== "intro" && getBeat(id).scene === scene.n).length;
  return { scene: scene.n, done: Math.min(done, total), total };
}

/**
 * Stats run 0-100 because the walkthrough's ending gates are written on that scale,
 * and both start at 5. The meters read out of 10 with the starting 5 shown as 5/10,
 * so the display maps 0-5 one to one and stretches 5-100 over 5-10.
 */
export function meterValue(raw: number): number {
  const r = clamp(raw, 0, 100);
  return r <= 5 ? r : 5 + ((r - 5) * 5) / 95;
}

export function meter(raw: number): string {
  const v = Math.round(meterValue(raw) * 10) / 10;
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

export function lastSceneDelta(before: Stats, after: Stats) {
  return { tension: after.tension - before.tension, connection: after.connection - before.connection };
}

/** Act 1's ending card is titled by the Scene 5 tone, Act 2's by the path, Act 3's by the stand-off answer. */
export const ACT_END_TITLES: Record<number, Partial<Record<ChoiceKey, { title: string; line: string }>>> = {
  1: {
    banter: { title: "Four Out of Ten", line: "You breathe loud. She scheduled a retake." },
    sweet: { title: "Fifty-Two Seconds", line: "The room tone ran long. She counted it anyway." },
    bold: { title: "Terms Pending", line: "One bed, no deal yet. The recorder heard everything." },
  },
  2: {
    pathA: { title: "The Rooftop", line: "Two o'clock, in the steam. The recorder is coming too. Don't be late, husband." },
    pathB: { title: "The Fireside", line: "Two o'clock in the library. Bring a blanket. Bring two." },
    pathC: { title: "The Bar", line: "Theo's games room, then the bar. If he wants a show, he buys the drinks." },
  },
  3: {
    honest: { title: "Which Part", line: "Thirty seconds on the recorder. She wants to figure out which part was never pretend." },
    allin: { title: "Say It Again", line: "She stopped the recording. You said it again. It sounded like relief." },
    heat: { title: "Don't Talk", line: "She switched the recorder off. The snow kept falling." },
    dodge: { title: "When the Flights Are Back", line: "She pulled the blanket around herself and turned to the window." },
  },
};

export function actEndCard(state: PlayState, act: number): { title: string; line: string } | null {
  const scene = getScene(getAct(act).scenes[getAct(act).scenes.length - 1]);
  const pick = sceneChoices(state, scene.n).find((p) => !scene.choices.find((c) => c.key === p.key)?.optional);
  return (pick && ACT_END_TITLES[act]?.[pick.key]) ?? null;
}

interface PlayStateV1 extends Omit<PlayState, "version" | "choices" | "actBreak" | "rewind"> {
  version: 1;
  choices: Record<string, { key: ChoiceKey; typed?: string; source?: "ai" | "script" }>;
  rewind: Omit<PlayStateV1, "rewind">[];
}

function migrateV1(s: Omit<PlayStateV1, "rewind">): Omit<PlayState, "rewind"> {
  const choices: Record<string, ChoiceRecord> = {};
  for (const [n, rec] of Object.entries(s.choices)) {
    const scene = getScene(Number(n));
    choices[scene.choiceBeat] = { ...rec, scene: scene.n };
  }
  return { ...s, version: 2, choices, actBreak: s.finished ? 1 : null, finished: false };
}

/** Accepts a save from storage or the cloud and returns a valid v2 state, or null. */
export function loadState(raw: unknown): PlayState | null {
  if (!raw || typeof raw !== "object") return null;
  const s = raw as { version?: unknown };
  try {
    let state: PlayState;
    if (s.version === 1) {
      const v1 = raw as PlayStateV1;
      state = { ...migrateV1(v1), rewind: (v1.rewind ?? []).map(migrateV1) };
    } else if (s.version === 2) {
      state = raw as PlayState;
    } else return null;
    if (!story.beats[state.beatId] || !state.stats || !state.flags || !Array.isArray(state.path)) return null;
    if (!state.path.every((id) => story.beats[id])) return null;
    const remap = (s: Omit<PlayState, "rewind">): Omit<PlayState, "rewind"> => {
      const choices: Record<string, ChoiceRecord> = {};
      for (const [beatId, rec] of Object.entries(s.choices ?? {})) {
        const beat = story.beats[beatId];
        choices[beatId] = beat ? { ...rec, scene: beat.scene } : rec;
      }
      const finished = Boolean(s.finished && s.actBreak === lastAct);
      return { ...s, choices, finished, flags: { ...INITIAL_FLAGS, ...s.flags } };
    };
    const remapped = remap(state);
    return { ...remapped, rewind: state.rewind.filter((r) => story.beats[r.beatId]).map(remap) };
  } catch {
    return null;
  }
}
