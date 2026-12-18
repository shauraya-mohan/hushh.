export type Tone = "banter" | "sweet" | "bold";
export type ChoiceKey = "banter" | "sweet" | "bold" | "ally" | "cocky";
export type Speaker = "Hana" | "Odile" | "Agent" | "You";

export interface Line {
  kind: "narration" | "dialogue" | "you";
  speaker?: Speaker;
  direction?: string;
  text: string;
  /** The player's chosen line repeated at the top of a branch. */
  echo?: boolean;
  /** Typed by the player rather than picked. */
  typed?: boolean;
}

export interface Effects {
  tension: number;
  connection: number;
  flags: Partial<Record<keyof Flags, number | boolean | string>>;
}

export interface Choice {
  key: ChoiceKey;
  tone: Tone;
  text: string;
  quoted: boolean;
  effects: Effects;
  next: string;
}

export interface Beat {
  id: string;
  scene: number;
  branch: ChoiceKey | null;
  image: string;
  face?: string;
  lines: Line[];
  next: string | null;
  choicePoint?: boolean;
  actEnd?: boolean;
  video?: { slot: string; src: string | null };
}

export interface Scene {
  n: number;
  id: string;
  title: string;
  location: string;
  time: string;
  clock: string;
  setting: string;
  choices: Choice[];
  firstBeat: string;
  choiceBeat: string;
  openingBeats: number;
  branchBeats: Partial<Record<ChoiceKey, number>>;
}

export interface Story {
  id: string;
  act: number;
  actTitle: string;
  actSubtitle: string;
  start: string;
  initialStats: Stats;
  scenes: Scene[];
  beats: Record<string, Beat>;
}

export interface Stats {
  tension: number;
  connection: number;
}

/** Every flag in the walkthrough. Act 1 only moves odile_ally and lies_caught. */
export interface Flags {
  washroom_reaction: "respectful" | "deflected" | "lingered" | null;
  pillow_wall_status: "up" | "fell" | "never_built" | null;
  borrowed_shirt: boolean;
  odile_ally: boolean;
  branch_path: "A" | "B" | "C" | null;
  theo_challenged: "ignored" | "handled" | "escalated" | null;
  bar_kiss_bluff: "none" | "cheek" | "kissed" | "failed" | null;
  learned_real_secret: boolean;
  stand_off_answer: "honest" | "all_in" | "heat" | "dodge" | null;
  lies_caught: number;
  noticed_ticket_lie: boolean;
  ruben_hint: boolean;
  fireside_confided: boolean;
}

export interface SceneChoiceRecord {
  key: ChoiceKey;
  typed?: string;
  source?: "ai" | "script";
}

export interface PlayState {
  version: 1;
  beatId: string;
  stats: Stats;
  flags: Flags;
  choices: Record<number, SceneChoiceRecord>;
  /** Beats seen in order, used for the story-so-far log and progress. */
  path: string[];
  /** Replacement lines for a branch's first beat when the player typed their own move. */
  overrides: Record<string, Line[]>;
  /** Snapshots taken right before each choice, for "Rewind a move". */
  rewind: Omit<PlayState, "rewind">[];
  finished: boolean;
  startedAt: number;
  updatedAt: number;
}
