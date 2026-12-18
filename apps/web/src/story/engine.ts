import storyJson from "./act1.json";
import type { Beat, Choice, ChoiceKey, Effects, Flags, Line, PlayState, Scene, Stats, Story } from "./types";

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
};

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

export function newGame(now = Date.now()): PlayState {
  return {
    version: 1,
    beatId: story.start,
    stats: { ...story.initialStats },
    flags: { ...INITIAL_FLAGS },
    choices: {},
    path: [story.start],
    overrides: {},
    rewind: [],
    finished: false,
    startedAt: now,
    updatedAt: now,
  };
}

export function getBeat(id: string): Beat {
  const b = story.beats[id];
  if (!b) throw new Error(`Unknown beat ${id}`);
  return b;
}

export function getScene(n: number): Scene {
  return story.scenes[n - 1];
}

export function beatLines(state: PlayState, beat: Beat): Line[] {
  return state.overrides[beat.id] ?? beat.lines;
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

/** Tap to continue. No-op on choice beats and at the end of the act. */
export function advance(state: PlayState, now = Date.now()): PlayState {
  const beat = getBeat(state.beatId);
  if (beat.choicePoint) return state;
  if (!beat.next) return beat.actEnd ? { ...state, finished: true, updatedAt: now } : state;
  return { ...state, beatId: beat.next, path: [...state.path, beat.next], updatedAt: now };
}

export interface ChooseOptions {
  typed?: string;
  /** Lines to show on the branch's first beat instead of the scripted ones. */
  replyLines?: Line[];
  source?: "ai" | "script";
}

export function findChoice(sceneN: number, key: ChoiceKey): Choice {
  const c = getScene(sceneN).choices.find((x) => x.key === key);
  if (!c) throw new Error(`Scene ${sceneN} has no ${key} choice`);
  return c;
}

export function choose(state: PlayState, key: ChoiceKey, opts: ChooseOptions = {}, now = Date.now()): PlayState {
  const beat = getBeat(state.beatId);
  if (!beat.choicePoint) throw new Error(`Beat ${beat.id} is not a choice point`);
  const choice = findChoice(beat.scene, key);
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
  return {
    ...state,
    beatId: choice.next,
    stats,
    flags,
    overrides,
    choices: { ...state.choices, [beat.scene]: { key, ...(opts.typed ? { typed: opts.typed, source: opts.source ?? "script" } : {}) } },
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

/** Beats in the scene for the chosen path, and how far along the player is, for the progress bar. */
export function sceneProgress(state: PlayState): { scene: number; done: number; total: number } {
  const beat = getBeat(state.beatId);
  const scene = getScene(beat.scene);
  const chosen = state.choices[scene.n]?.key;
  const branchLen = chosen ? scene.branchBeats[chosen] ?? 3 : Math.max(...Object.values(scene.branchBeats).map(Number));
  const total = scene.openingBeats + branchLen;
  const done = state.path.filter((id) => getBeat(id).scene === scene.n).length;
  return { scene: scene.n, done: Math.min(done, total), total };
}

/** Meters in the design run 0-10; story stats run 0-100. */
export function meter(n: number): string {
  const v = n / 10;
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

export function lastSceneDelta(before: Stats, after: Stats) {
  return { tension: after.tension - before.tension, connection: after.connection - before.connection };
}

export const ACT_END_TITLES: Record<string, { title: string; line: string }> = {
  banter: { title: "Four Out of Ten", line: "You breathe loud. She scheduled a retake." },
  sweet: { title: "Fifty-Two Seconds", line: "The room tone ran long. She counted it anyway." },
  bold: { title: "Terms Pending", line: "One bed, no deal yet. The recorder heard everything." },
};
