import { describe, expect, it } from "vitest";
import { completionRow, profileRow, saveRow } from "@/lib/cloud";
import { isPrivilegedKey } from "@/lib/supabase";
import { DEFAULT_PROFILE } from "@/lib/storage";
import { advance, choose, newGame } from "@/story/engine";

const jwt = (role: string) => ["e30", Buffer.from(JSON.stringify({ role })).toString("base64url"), "sig"].join(".");

describe("Supabase client key guard", () => {
  it("refuses service-role and secret keys in the browser", () => {
    expect(isPrivilegedKey(jwt("service_role"))).toBe(true);
    expect(isPrivilegedKey("sb_secret_abc")).toBe(true);
    expect(isPrivilegedKey(jwt("anon"))).toBe(false);
    expect(isPrivilegedKey("sb_publishable_abc")).toBe(false);
  });
});

describe("cloud rows", () => {
  it("maps a save onto the story_saves columns", () => {
    let s = newGame(1_700_000_000_000);
    while (s.beatId !== "s01-b3") s = advance(s, 1_700_000_000_000);
    s = choose(s, "bold", {}, 1_700_000_000_000);
    const row = saveRow("u1", s);
    expect(row).toMatchObject({ user_id: "u1", story_id: "room-404", version: 2, beat_id: "s01-bold-r", act: 1, scene: 1, tension: 12, connection: 6, finished: false, act_break: null });
    expect(row.client_updated_at).toBe("2023-11-14T22:13:20.000Z");
    expect(row.state.rewind).toHaveLength(1);
  });

  it("maps the profile and completions", () => {
    expect(profileRow("u1", { ...DEFAULT_PROFILE, name: "Sam", pronouns: "he", onboarded: true }, { saved: ["room-404"], completions: [] })).toMatchObject({
      id: "u1",
      display_name: "Sam",
      pronouns: "he",
      onboarded: true,
      saved_stories: ["room-404"],
    });
    expect(completionRow("u1", { act: 2, finalChoice: "pathB", stats: { tension: 40, connection: 70 }, lies_caught: 0, odile_ally: true, at: 0 })).toMatchObject({
      act: 2,
      final_choice: "pathB",
      completed_at: "1970-01-01T00:00:00.000Z",
      flags: { odile_ally: true, lies_caught: 0 },
    });
  });
});
