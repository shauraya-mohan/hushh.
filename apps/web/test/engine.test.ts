import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { advance, beatLines, choose, getBeat, newGame, rewindMove, story } from "@/story/engine";
import type { ChoiceKey, PlayState } from "@/story/types";

function play(picks: ChoiceKey[], typedAt?: { scene: number; text: string }): PlayState {
  let s = newGame(0);
  let guard = 0;
  while (!s.finished && guard++ < 200) {
    const b = getBeat(s.beatId);
    if (b.choicePoint) {
      const key = picks[b.scene - 1];
      s = choose(s, key, typedAt?.scene === b.scene ? { typed: typedAt.text } : {}, 0);
    } else {
      s = advance(s, 0);
    }
  }
  return s;
}

const scenes = story.scenes.map((sc) => sc.choices.map((c) => c.key));
const allPaths: ChoiceKey[][] = scenes.reduce<ChoiceKey[][]>((acc, keys) => acc.flatMap((p) => keys.map((k) => [...p, k])), [[]]);

describe("Act 1 story graph", () => {
  it("has 69 beats, each with an image on disk", () => {
    expect(Object.keys(story.beats)).toHaveLength(69);
    for (const b of Object.values(story.beats)) {
      expect(existsSync(path.join(__dirname, "../public", b.image)), b.id).toBe(true);
    }
  });

  it("offers banter/sweet/bold everywhere, plus ally/cocky in Scene 4", () => {
    expect(scenes).toEqual([
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "bold"],
      ["banter", "sweet", "ally", "cocky"],
      ["banter", "sweet", "bold"],
    ]);
  });

  it(`finishes every one of the ${allPaths.length} paths and shows 34 beats on each`, () => {
    for (const picks of allPaths) {
      const s = play(picks);
      expect(s.finished, picks.join(",")).toBe(true);
      expect(s.path).toHaveLength(34);
      expect(new Set(s.path.map((id) => getBeat(id).image)).size).toBe(34);
      for (const [i, key] of picks.entries()) {
        const branchBeats = s.path.filter((id) => getBeat(id).scene === i + 1 && getBeat(id).branch);
        expect(branchBeats.every((id) => getBeat(id).branch === key)).toBe(true);
        expect(branchBeats.length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("each branch rejoins the first beat of the next scene", () => {
    for (const sc of story.scenes.slice(0, 4)) {
      const nextFirst = story.scenes[sc.n].firstBeat;
      for (const c of sc.choices) {
        let id: string | null = c.next;
        let last = id;
        while (id && getBeat(id).scene === sc.n) {
          last = id;
          id = getBeat(id).next;
        }
        expect(id, `${sc.n}/${c.key} from ${last}`).toBe(nextFirst);
      }
    }
  });

  it("tracks Tension and Connection from 5/5 using the script's numbers", () => {
    const s = play(["bold", "bold", "bold", "cocky", "bold"]);
    expect(s.stats).toEqual({ tension: 5 + 7 + 6 + 7 + 2 + 7, connection: 5 + 1 + 1 + 0 - 5 + 1 });
    const sweet = play(["sweet", "sweet", "sweet", "sweet", "sweet"]);
    expect(sweet.stats).toEqual({ tension: 5 + 1 + 2 + 3 + 3 + 2, connection: 5 + 6 + 6 + 6 + 6 + 6 });
  });

  it("sets odile_ally on ally and counts lies_caught on cocky", () => {
    const ally = play(["banter", "banter", "banter", "ally", "banter"]);
    expect(ally.flags.odile_ally).toBe(true);
    expect(ally.flags.lies_caught).toBe(0);
    const cocky = play(["banter", "banter", "banter", "cocky", "banter"]);
    expect(cocky.flags.odile_ally).toBe(false);
    expect(cocky.flags.lies_caught).toBe(1);
  });

  it("does not let a tap skip a choice", () => {
    let s = newGame(0);
    while (!getBeat(s.beatId).choicePoint) s = advance(s, 0);
    expect(advance(s, 0)).toBe(s);
  });

  it("swaps in the typed line on the branch's first beat", () => {
    let s = newGame(0);
    while (!getBeat(s.beatId).choicePoint) s = advance(s, 0);
    s = choose(s, "sweet", { typed: "Cheers to the blizzard", replyLines: [{ kind: "dialogue", speaker: "Hana", text: "To the blizzard." }] }, 0);
    expect(s.beatId).toBe("s01-sweet-r");
    expect(beatLines(s, getBeat(s.beatId)).map((l) => l.text)).toEqual(["Cheers to the blizzard", "To the blizzard."]);
    expect(s.choices[1]).toMatchObject({ key: "sweet", typed: "Cheers to the blizzard" });
  });

  it("keeps the scripted reply when there is no AI reply", () => {
    let s = newGame(0);
    while (!getBeat(s.beatId).choicePoint) s = advance(s, 0);
    s = choose(s, "banter", { typed: "objection" }, 0);
    const lines = beatLines(s, getBeat(s.beatId));
    expect(lines[0]).toMatchObject({ kind: "you", text: "objection", typed: true });
    expect(lines[1].text).toMatch(/A lawyer\. Cute\./);
  });

  it("rewinds a move, restoring stats and position", () => {
    let s = newGame(0);
    while (!getBeat(s.beatId).choicePoint) s = advance(s, 0);
    const before = s;
    s = advance(choose(s, "bold", {}, 0), 0);
    const back = rewindMove(s, 0);
    expect(back.beatId).toBe(before.beatId);
    expect(back.stats).toEqual(before.stats);
    expect(back.rewind).toHaveLength(0);
  });
});
