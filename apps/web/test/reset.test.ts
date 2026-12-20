import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_PROFILE, KEYS } from "@/lib/storage";
import { INITIAL_FLAGS, advance, beatChoices, choose, getBeat, meter, newGame, story } from "@/story/engine";
import type { PlayState } from "@/story/types";

function fakeWindow() {
  const data = new Map<string, string>();
  const localStorage = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  };
  vi.stubGlobal("window", { localStorage, addEventListener() {}, removeEventListener() {} });
  return data;
}

/** A run a few choices deep, with a typed reply, flags and rewind snapshots. */
function playedRun(): PlayState {
  let s = newGame(1);
  while (!getBeat(s.beatId).choices) s = advance(s, 2);
  s = choose(s, "bold", { typed: "Bold of you to assume I'd share", replyLines: [{ kind: "dialogue", speaker: "Hana", text: "Watch me." }], source: "ai" }, 3);
  let guard = 0;
  while (getBeat(s.beatId).scene < 3 && guard++ < 60) {
    const beat = getBeat(s.beatId);
    s = beat.choices ? choose(s, beatChoices(beat)[0].key, {}, 4) : advance(s, 4);
  }
  return s;
}

beforeEach(() => {
  vi.resetModules();
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.doUnmock("@/lib/cloud-status");
  vi.doUnmock("@/lib/cloud");
});

describe("resetStory", () => {
  it("wipes the local run back to Act 1's first beat with meters at 5", async () => {
    const data = fakeWindow();
    const before = playedRun();
    expect(Object.keys(before.choices).length).toBeGreaterThan(1);
    expect(Object.keys(before.overrides)).not.toHaveLength(0);
    data.set(KEYS.save, JSON.stringify(before));
    data.set(KEYS.profile, JSON.stringify({ ...DEFAULT_PROFILE, name: "Sam", onboarded: true, ageConfirmed: true }));

    const { resetStory } = await import("@/lib/reset");
    const { onWrite } = await import("@/lib/storage");
    const writes: string[] = [];
    onWrite((k) => writes.push(k));
    const after = resetStory(10);

    expect(after.beatId).toBe(story.start);
    expect(getBeat(after.beatId)).toMatchObject({ act: 1, scene: 1 });
    expect([meter(after.stats.tension), meter(after.stats.connection)]).toEqual(["5", "5"]);
    expect(after).toMatchObject({ flags: INITIAL_FLAGS, choices: {}, overrides: {}, rewind: [], path: [story.start], actBreak: null, finished: false });
    expect(JSON.parse(data.get(KEYS.save)!)).toEqual(after);
    expect(JSON.parse(data.get(KEYS.profile)!).name).toBe("Sam");
    // The fresh save must not be queued for upload before the old cloud row is deleted.
    expect(writes).toEqual([]);
  });

  it("clears the cloud save when Supabase is configured", async () => {
    fakeWindow();
    const clearCloudSave = vi.fn(async () => {});
    vi.doMock("@/lib/cloud-status", () => ({ cloudConfigured: true }));
    vi.doMock("@/lib/cloud", () => ({ clearCloudSave }));
    const { resetStory } = await import("@/lib/reset");
    resetStory(10);
    await vi.waitFor(() => expect(clearCloudSave).toHaveBeenCalledOnce());
  });
});

describe("deleteCloudSave", () => {
  it("deletes only this player's Room 404 save row", async () => {
    const calls: unknown[][] = [];
    const query = {
      delete: () => (calls.push(["delete"]), query),
      eq: (col: string, val: string) => (calls.push(["eq", col, val]), query),
      then: (ok: (r: { error: null }) => void) => ok({ error: null }),
    };
    const sb = { from: (t: string) => (calls.push(["from", t]), query) } as unknown as SupabaseClient;
    const { deleteCloudSave } = await import("@/lib/cloud");
    await deleteCloudSave(sb, "u1");
    expect(calls).toEqual([["from", "story_saves"], ["delete"], ["eq", "user_id", "u1"], ["eq", "story_id", "room-404"]]);
  });
});
