export type Tone = "banter" | "sweet" | "bold";
export type ChoiceKey =
  | "banter"
  | "sweet"
  | "bold"
  | "ally"
  | "cocky"
  | "observant"
  | "respectful"
  | "joke"
  | "lingered"
  | "safe"
  | "pathA"
  | "pathB"
  | "pathC"
  | "ruben"
  | "secret"
  | "honest"
  | "allin"
  | "heat"
  | "dodge";
export type Speaker = "Hana" | "Odile" | "Agent" | "Theo" | "Ruben" | "You";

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
  /** Shown on the choice chip next to the tone dot. */
  label: string;
  text: string;
  quoted: boolean;
  effects: Effects;
  next: string;
  /** Scene 11's side moves, which lead back to the path choice. */
  optional?: boolean;
}

export interface Beat {
  id: string;
  act: number;
  scene: number;
  branch: ChoiceKey | null;
  image: string;
  face?: string;
  lines: Line[];
  next: string | null;
  /** Choice keys offered on this beat. A beat with choices waits for a pick. */
  choices?: ChoiceKey[];
  /** Last beat of an act. */
  actEnd?: number;
  video?: { slot: string; src: string | null; once?: boolean };
}

export interface Scene {
  /** Position in the whole story, 1-based. */
  n: number;
  /** Script label, e.g. "10B". */
  label: string;
  id: string;
  act: number;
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

export interface Act {
  n: number;
  title: string;
  subtitle: string;
  scenes: number[];
  start: string;
}

export interface Story {
  id: string;
  title: string;
  start: string;
  initialStats: Stats;
  acts: Act[];
  scenes: Scene[];
  beats: Record<string, Beat>;
}

export interface Stats {
  tension: number;
  connection: number;
}

/** Every flag in the walkthrough. Acts 1-3 set these as the scripts name them. */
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
  rooftop_tease: boolean;
  blanket_shared: boolean;
}

export interface ChoiceRecord {
  key: ChoiceKey;
  scene: number;
  typed?: string;
  source?: "ai" | "script";
}

export interface PlayState {
  version: 2;
  beatId: string;
  stats: Stats;
  flags: Flags;
  /** Picks keyed by the beat they were made on (Scene 11 has two choice beats). */
  choices: Record<string, ChoiceRecord>;
  /** Beats seen in order, used for the story-so-far log and progress. */
  path: string[];
  /** Replacement lines for a branch's first beat when the player typed their own move. */
  overrides: Record<string, Line[]>;
  /** Snapshots taken right before each choice, for "Rewind a move". */
  rewind: Omit<PlayState, "rewind">[];
  /** Set when the player reaches the end of an act; the act card shows until they continue. */
  actBreak: number | null;
  /** True once the last built act is over. */
  finished: boolean;
  startedAt: number;
  updatedAt: number;
}
