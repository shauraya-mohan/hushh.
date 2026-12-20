import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import {
  actEndCard,
  advance,
  beatChoices,
  beatLines,
  choose,
  continueToNextAct,
  getBeat,
  loadState,
  meter,
  newGame,
  replayAct,
  rewindMove,
  sceneProgress,
  story,
} from "@/story/engine";
import type { ChoiceKey, PlayState } from "@/story/types";

const publicDir = path.join(__dirname, "../public");

/** Taps until the next choice, act card or end. */
function tapToChoice(s: PlayState): PlayState {
  let guard = 0;
  while (!getBeat(s.beatId).choices && s.actBreak === null && guard++ < 100) s = advance(s, 0);
  return s;
}

/** Plays with one pick per choice beat, in order, through every act card. Stops when the picks run out. */
function play(picks: ChoiceKey[], opts: { stopAtAct?: number } = {}): PlayState {
  let s = newGame(0);
  const queue = [...picks];
  let guard = 0;
  while (!s.finished && guard++ < 400) {
    s = tapToChoice(s);
    if (s.actBreak !== null) {
      if (s.finished || opts.stopAtAct === s.actBreak) return s;
      s = continueToNextAct(s, 0);
      continue;
    }
    const key = queue.shift();
    if (!key) return s;
    s = choose(s, key, {}, 0);
  }
  return s;
}

/** Depth-first walk over every pick from `from` until the act card for `act`. */
function explore(from: PlayState, act: number, onEnd: (s: PlayState, picks: ChoiceKey[]) => void, picks: ChoiceKey[] = []) {
  const s = tapToChoice(from);
  if (s.actBreak !== null) {
    expect(s.actBreak, picks.join(",")).toBe(act);
    onEnd(s, picks);
    return;
  }
  for (const c of beatChoices(getBeat(s.beatId))) explore(choose(s, c.key, {}, 0), act, onEnd, [...picks, c.key]);
}

const act1Beats = (s: PlayState) => s.path.filter((id) => id !== "intro" && getBeat(id).act === 1);
const act2Beats = (s: PlayState) => s.path.filter((id) => getBeat(id).act === 2);
const act3Beats = (s: PlayState) => s.path.filter((id) => getBeat(id).act === 3);

describe("Room 404 story graph", () => {
  it("has every Act 1, Act 2 and Act 3 beat with an image on disk", () => {
    const beats = Object.values(story.beats);
    expect(beats.filter((b) => b.act === 1 && b.id !== "intro")).toHaveLength(69);
    expect(beats.filter((b) => b.act === 2)).toHaveLength(115);
    expect(beats.filter((b) => b.act === 3)).toHaveLength(132);
    for (const b of beats) {
      expect(existsSync(path.join(publicDir, b.image)), b.id).toBe(true);
      if (b.act === 2) expect(b.image).toBe(`/story/room-404/act2/${b.id}.jpg`);
      if (b.act === 3) expect(b.image).toBe(`/story/room-404/act3/${b.id}.jpg`);
      if (b.video?.src) expect(existsSync(path.join(publicDir, b.video.src)), b.video.src).toBe(true);
      expect(b.lines.length, b.id).toBeGreaterThan(0);
      for (const l of b.lines) if (l.kind === "dialogue") expect(l.text, b.id).not.toMatch(/"/);
    }
  });

  it("lays out the acts and scenes from the scripts, including 8B, 10C and 10B", () => {
    expect(story.acts.map((a) => a.scenes.map((n) => story.scenes[n - 1].label))).toEqual([
      ["1", "2", "3", "4", "5"],
      ["6", "7", "8", "8B", "9", "10", "10C", "10B", "11"],
      ["13A", "13B", "13C", "14A", "14B", "14C", "15", "16", "17", "18"],
    ]);
    expect(story.scenes.map((s) => s.choices.map((c) => c.key))).toEqual([
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "ally", "cocky"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["observant", "sweet", "bold", "banter"],
      ["respectful", "joke", "lingered"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["safe", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["ally", "cocky", "pathA", "pathB", "pathC"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold", "cocky"],
      ["ruben", "sweet", "bold"],
      ["banter", "sweet", "bold", "secret"],
      ["honest", "allin", "heat", "dodge"],
    ]);
  });

  it("wires the intro clip, the check-in whisper, the bathrobe clips and the Act 3 snow walk", () => {
    expect(story.start).toBe("intro");
    expect(getBeat("intro")).toMatchObject({ next: "s01-b1", video: { slot: "V01", once: true } });
    expect(getBeat("s04-b1").video).toMatchObject({ slot: "V02", src: "/story/room-404/video/s04-checkin-whisper-480p.mp4" });
    expect(getBeat("s08r-b1").video).toMatchObject({ slot: "R1", src: "/story/room-404/video/robe-1-found-the-bathrobe-480p.mp4" });
    expect(getBeat("s08r-b2").video).toMatchObject({ slot: "R2", src: "/story/room-404/video/robe-2-eyes-up-here-480p.mp4" });
    expect(getBeat("s10r-b1").video).toMatchObject({ slot: "R3", src: "/story/room-404/video/robe-3-armour-morning-480p.mp4" });
    expect(getBeat("s13a-b1").video).toMatchObject({ slot: "V13", src: "/story/room-404/video/act3-snow-walk-hana-480p.mp4" });
    expect(getBeat("s13b-b1").video?.src).toBe("/story/room-404/video/act3-snow-walk-hana-480p.mp4");
    expect(getBeat("s13c-b1").video?.src).toBe("/story/room-404/video/act3-snow-walk-hana-480p.mp4");
  });

  it("finishes every Act 1 path in 34 beats, each with its own image", () => {
    let n = 0;
    explore(newGame(0), 1, (s, picks) => {
      n++;
      const beats = act1Beats(s);
      expect(beats, picks.join(",")).toHaveLength(34);
      expect(new Set(beats.map((id) => getBeat(id).image)).size).toBe(34);
      expect(getBeat(s.beatId).actEnd).toBe(1);
      expect(s.finished).toBe(false);
    });
    expect(n).toBe(3 * 3 * 3 * 4 * 3);
  });

  it("finishes every Act 2 path, playing each pick's own branch beats, in 56 beats (59 with a Scene 11 side move)", { timeout: 60_000 }, () => {
    const start = continueToNextAct(play(["banter", "sweet", "bold", "ally", "sweet"], { stopAtAct: 1 }), 0);
    expect(start.beatId).toBe("s06-b1");
    let n = 0;
    const lengths = new Map<number, number>();
    explore(start, 2, (s, picks) => {
      n++;
      expect(s.finished).toBe(false);
      const beats = act2Beats(s);
      const side = picks.includes("ally") || picks.includes("cocky");
      expect(beats, picks.join(",")).toHaveLength(side ? 59 : 56);
      expect(new Set(beats.map((id) => getBeat(id).image)).size).toBe(beats.length);
      lengths.set(beats.length, (lengths.get(beats.length) ?? 0) + 1);
      // Every branch beat in a scene belongs to a pick made in that scene.
      for (const id of beats) {
        const b = getBeat(id);
        if (b.branch) expect(Object.values(s.choices).some((c) => c.scene === b.scene && c.key === b.branch), id).toBe(true);
      }
      expect(s.flags.branch_path).toBe(picks.at(-1)!.slice(-1));
      const next = { A: "s13a-b1", B: "s13b-b1", C: "s13c-b1" }[s.flags.branch_path!];
      expect(getBeat(s.beatId).next).toBe(next);
    });
    const main = 3 * 4 * 3 * 3 * 3 * 3 * 3 * 3;
    expect(n).toBe(main * 9);
    expect(lengths.get(56)).toBe(main * 3);
    expect(lengths.get(59)).toBe(main * 6);
  });

  it("finishes every Act 3 path from each Scene 11 route, in 39 beats", { timeout: 30_000 }, () => {
    const starts: Record<string, PlayState> = {
      pathA: continueToNextAct(play(["banter", "sweet", "bold", "ally", "sweet", "banter", "banter", "respectful", "banter", "sweet", "sweet", "banter", "sweet", "pathA"], { stopAtAct: 2 }), 0),
      pathB: continueToNextAct(play(["banter", "sweet", "bold", "ally", "sweet", "banter", "banter", "respectful", "banter", "sweet", "sweet", "banter", "sweet", "pathB"], { stopAtAct: 2 }), 0),
      pathC: continueToNextAct(play(["banter", "sweet", "bold", "ally", "sweet", "banter", "banter", "respectful", "banter", "sweet", "sweet", "banter", "sweet", "pathC"], { stopAtAct: 2 }), 0),
    };
    expect(starts.pathA.beatId).toBe("s13a-b1");
    expect(starts.pathB.beatId).toBe("s13b-b1");
    expect(starts.pathC.beatId).toBe("s13c-b1");
    for (const [path, start] of Object.entries(starts)) {
      let n = 0;
      explore(start, 3, (s, picks) => {
        n++;
        expect(s.finished).toBe(true);
        const beats = act3Beats(s);
        expect(beats, `${path} ${picks.join(",")}`).toHaveLength(39);
        expect(new Set(beats.map((id) => getBeat(id).image)).size).toBe(39);
        for (const id of beats) {
          const b = getBeat(id);
          if (b.branch) expect(Object.values(s.choices).some((c) => c.scene === b.scene && c.key === b.branch), id).toBe(true);
        }
        expect(getBeat(s.beatId).actEnd).toBe(3);
      });
      expect(n, path).toBe(3 * 3 * 4 * 3 * 4 * 4);
    }
  });

  it("each branch rejoins the first beat of the next scene, across the act break too", () => {
    const nextByPath: Record<string, string> = { pathA: "s13a-b1", pathB: "s13b-b1", pathC: "s13c-b1" };
    const nextByLabel: Record<string, string> = {
      "13A": "s14a-b1",
      "13B": "s14b-b1",
      "13C": "s14c-b1",
      "14A": "s15-b1",
      "14B": "s15-b1",
      "14C": "s15-b1",
    };
    for (const sc of story.scenes.slice(0, -1)) {
      for (const c of sc.choices) {
        let id: string | null = c.next;
        while (id && getBeat(id).scene === sc.n && !getBeat(id).choices) id = getBeat(id).next;
        if (id && getBeat(id).choices) continue;
        const want = nextByPath[c.key] ?? nextByLabel[sc.label] ?? story.scenes[sc.n]?.firstBeat;
        expect(id, `${sc.label}/${c.key}`).toBe(want);
      }
    }
  });

  it("only offers the path choice after a Scene 11 side move", () => {
    for (const id of ["s11-ally-3", "s11-cocky-3"]) expect(getBeat(id).choices).toEqual(["pathA", "pathB", "pathC"]);
  });
});

describe("state across acts", () => {
  const bold1: ChoiceKey[] = ["bold", "bold", "bold", "cocky", "bold"];

  it("carries Tension, Connection and flags from Act 1 into Act 2", () => {
    const end1 = play(bold1, { stopAtAct: 1 });
    expect(end1.stats).toEqual({ tension: 5 + 7 + 6 + 7 + 2 + 7, connection: 5 + 1 + 1 + 0 - 5 + 1 });
    expect(end1.flags.lies_caught).toBe(1);
    const a2 = continueToNextAct(end1, 0);
    expect(a2).toMatchObject({ beatId: "s06-b1", actBreak: null, stats: end1.stats });
    expect(a2.flags.lies_caught).toBe(1);
  });

  it("adds up Act 2's numbers and flags from the script", () => {
    const s = play([...bold1, "bold", "observant", "lingered", "banter", "sweet", "safe", "sweet", "banter", "cocky", "pathA"], { stopAtAct: 2 });
    expect(s.finished).toBe(false);
    expect(s.actBreak).toBe(2);
    expect(s.stats).toEqual({
      tension: Math.min(100, 34 + 7 + 1 + 8 + 2 + 3 - 3 + 3 + 1 + 2 + 3),
      connection: Math.max(0, 3 + 1 + 3 - 2 + 3 + 7 + 2 + 6 + 3 - 5 + 1),
    });
    expect(s.flags).toMatchObject({
      noticed_ticket_lie: true,
      washroom_reaction: "lingered",
      borrowed_shirt: true,
      pillow_wall_status: "up",
      lies_caught: 2,
      branch_path: "A",
    });
    expect(actEndCard(s, 2)?.title).toBe("The Rooftop");
  });

  it("sets odile_ally from the Scene 11 side move", () => {
    const s = play(["banter", "banter", "banter", "banter", "banter", "banter", "banter", "respectful", "banter", "banter", "sweet", "sweet", "sweet", "ally", "pathB"], { stopAtAct: 2 });
    expect(s.flags).toMatchObject({ odile_ally: true, washroom_reaction: "respectful", pillow_wall_status: "fell", branch_path: "B" });
  });

  it("stops at each act card until the player continues", () => {
    const end1 = play(bold1, { stopAtAct: 1 });
    expect(end1.actBreak).toBe(1);
    expect(advance(end1, 0)).toBe(end1);
    const end2 = play([...bold1, "banter", "banter", "joke", "sweet", "banter", "bold", "banter", "bold", "pathC"], { stopAtAct: 2 });
    expect(end2).toMatchObject({ actBreak: 2, finished: false });
    const a3 = continueToNextAct(end2, 0);
    expect(a3.beatId).toBe("s13c-b1");
    expect(advance(end2, 0)).toBe(end2);
  });

  it("rewinds the path choice from the end-of-Act-2 card", () => {
    const end2 = play([...bold1, "banter", "banter", "joke", "sweet", "banter", "bold", "banter", "bold", "pathC"], { stopAtAct: 2 });
    const back = rewindMove(end2, 0);
    expect(back).toMatchObject({ beatId: "s11-b4", actBreak: null, finished: false });
    expect(back.flags.branch_path).toBeNull();
  });

  it("replays Act 2 with the stats the player carried out of Act 1", () => {
    const end1 = play(bold1, { stopAtAct: 1 });
    const end2 = play([...bold1, "sweet", "sweet", "respectful", "sweet", "sweet", "sweet", "sweet", "sweet", "pathB"], { stopAtAct: 2 });
    const again = replayAct(end2, 2, 0);
    expect(again).toMatchObject({ beatId: "s06-b1", actBreak: null, finished: false, stats: end1.stats });
    expect(again.flags).toEqual(end1.flags);
    expect(Object.values(again.choices).every((c) => c.scene <= 5)).toBe(true);
    expect(again.path.at(-1)).toBe("s06-b1");
    expect(again.path.filter((id) => getBeat(id).act === 2)).toHaveLength(1);
  });

  it("tracks progress inside Scene 11 including a side move", () => {
    let s = play([...bold1, "banter", "banter", "joke", "sweet", "banter", "bold", "banter", "bold"]);
    expect(s.beatId).toBe("s11-b4");
    expect(sceneProgress(s)).toMatchObject({ done: 4, total: 7 });
    s = choose(s, "ally", {}, 0);
    expect(sceneProgress(s)).toMatchObject({ done: 5, total: 10 });
  });
});

describe("typed moves and rewind", () => {
  it("does not let a tap skip a choice", () => {
    const s = tapToChoice(newGame(0));
    expect(advance(s, 0)).toBe(s);
  });

  it("swaps in the typed line on the branch's first beat", () => {
    let s = tapToChoice(newGame(0));
    s = choose(s, "sweet", { typed: "Cheers to the blizzard", replyLines: [{ kind: "dialogue", speaker: "Hana", text: "To the blizzard." }] }, 0);
    expect(s.beatId).toBe("s01-sweet-r");
    expect(beatLines(s, getBeat(s.beatId)).map((l) => l.text)).toEqual(["Cheers to the blizzard", "To the blizzard."]);
    expect(s.choices["s01-b3"]).toMatchObject({ key: "sweet", scene: 1, typed: "Cheers to the blizzard" });
  });

  it("takes typed moves on Act 2 choice beats", () => {
    let s = tapToChoice(continueToNextAct(play(["banter", "banter", "banter", "banter", "banter"], { stopAtAct: 1 }), 0));
    expect(s.beatId).toBe("s06-b5");
    s = choose(s, "bold", { typed: "Rule four: you're cute when you write rules", replyLines: [{ kind: "dialogue", speaker: "Hana", text: "Rule five: no." }] }, 0);
    expect(beatLines(s, getBeat("s06-bold-r")).map((l) => l.text)).toEqual(["Rule four: you're cute when you write rules", "Rule five: no."]);
  });

  it("keeps the scripted reply when there is no AI reply", () => {
    let s = tapToChoice(newGame(0));
    s = choose(s, "banter", { typed: "objection" }, 0);
    const lines = beatLines(s, getBeat(s.beatId));
    expect(lines[0]).toMatchObject({ kind: "you", text: "objection", typed: true });
    expect(lines[1].text).toMatch(/A lawyer\. Cute\./);
  });

  it("rewinds a move, restoring stats and position", () => {
    const before = tapToChoice(newGame(0));
    const s = advance(choose(before, "bold", {}, 0), 0);
    const back = rewindMove(s, 0);
    expect(back.beatId).toBe(before.beatId);
    expect(back.stats).toEqual(before.stats);
    expect(back.rewind).toHaveLength(0);
  });
});

describe("meters", () => {
  it("shows the starting 5 as 5 out of 10, and 100 as 10", () => {
    expect(meter(5)).toBe("5");
    expect(meter(0)).toBe("0");
    expect(meter(100)).toBe("10");
    expect(meter(24)).toBe("6");
    expect(meter(34)).toBe("6.5");
  });
});

describe("saves", () => {
  it("migrates an Act 1 save from part 1", () => {
    const v1 = {
      version: 1,
      beatId: "s05-bold-4",
      stats: { tension: 34, connection: 3 },
      flags: { lies_caught: 1, odile_ally: false },
      choices: { 1: { key: "bold" }, 4: { key: "cocky", typed: "three years", source: "ai" }, 5: { key: "bold" } },
      path: ["s01-b1", "s05-bold-4"],
      overrides: {},
      rewind: [{ version: 1, beatId: "s05-b3", stats: { tension: 27, connection: 2 }, flags: {}, choices: {}, path: ["s01-b1"], overrides: {}, finished: false, startedAt: 0, updatedAt: 0 }],
      finished: true,
      startedAt: 0,
      updatedAt: 0,
    };
    const s = loadState(v1)!;
    expect(s).toMatchObject({ version: 2, actBreak: 1, finished: false, beatId: "s05-bold-4" });
    expect(s.choices["s04-b5"]).toMatchObject({ key: "cocky", scene: 4, typed: "three years" });
    expect(s.flags.borrowed_shirt).toBe(false);
    expect(s.rewind[0]).toMatchObject({ version: 2, actBreak: null });
    expect(continueToNextAct(s, 0).beatId).toBe("s06-b1");
  });

  it("reopens a finished Act 2 save so Act 3 can start", () => {
    const end2 = play(["banter", "sweet", "bold", "ally", "sweet", "banter", "banter", "respectful", "banter", "sweet", "sweet", "banter", "sweet", "pathA"], { stopAtAct: 2 });
    const loaded = loadState({ ...end2, finished: true })!;
    expect(loaded).toMatchObject({ actBreak: 2, finished: false });
    expect(continueToNextAct(loaded, 0).beatId).toBe("s13a-b1");
  });

  it("rejects saves pointing at beats that don't exist", () => {
    expect(loadState({ ...newGame(0), beatId: "s99-b1" })).toBeNull();
    expect(loadState({ version: 3 })).toBeNull();
    expect(loadState(null)).toBeNull();
  });
});
