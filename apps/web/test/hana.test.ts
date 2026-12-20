import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { classifyTyped, cleanTyped } from "@/lib/classify";

describe("classifyTyped (offline fallback)", () => {
  const three = ["banter", "sweet", "bold"] as const;
  it.each([
    ["Thank you, I'm really glad you're here", "sweet"],
    ["Want to share the bed? I could kiss you for warmth", "bold"],
    ["lol you owe me a refund for that pretzel", "banter"],
    ["mmm", "banter"],
  ])("%s -> %s", (text, want) => {
    expect(classifyTyped(text, [...three])).toBe(want);
  });

  it("finds ally and cocky in Scene 4", () => {
    const four = ["banter", "sweet", "ally", "cocky"] as const;
    expect(classifyTyped("Odile, how did you know it was the honeymoon suite?", [...four])).toBe("ally");
    expect(classifyTyped("Three years. Actually it's three years, she's wrong", [...four])).toBe("cocky");
  });

  it("maps Act 2 lines onto Act 2 choice kinds", () => {
    expect(classifyTyped("Your lie was the ticket, you touched your ear cuff", ["observant", "sweet", "bold", "banter"])).toBe("observant");
    expect(classifyTyped("Sorry! I'll close the door, eyes on the ceiling", ["respectful", "joke", "lingered"])).toBe("respectful");
    expect(classifyTyped("Wow. I can't look away", ["respectful", "joke", "lingered"])).toBe("lingered");
    expect(classifyTyped("hmm", ["respectful", "joke", "lingered"])).toBe("respectful");
    expect(classifyTyped("Let me rebuild the pillow wall, goodnight", ["safe", "sweet", "bold"])).toBe("safe");
    expect(classifyTyped("The hot tub on the roof, obviously", ["ally", "cocky", "pathA", "pathB", "pathC"])).toBe("pathA");
    expect(classifyTyped("Somewhere quiet by the fire", ["ally", "cocky", "pathA", "pathB", "pathC"])).toBe("pathB");
    expect(classifyTyped("Let's get drinks at the bar", ["ally", "cocky", "pathA", "pathB", "pathC"])).toBe("pathC");
    expect(classifyTyped("Odile, thank you for the basket", ["ally", "cocky", "pathA", "pathB", "pathC"])).toBe("ally");
    expect(classifyTyped("ok", ["ally", "cocky", "pathA", "pathB", "pathC"])).toBe("pathC");
  });

  it("maps Act 3 lines onto Act 3 choice kinds", () => {
    expect(classifyTyped("Ruben, what do you honestly think?", ["ruben", "sweet", "bold"])).toBe("ruben");
    expect(classifyTyped("Why do you have two huge bags for a quick gig?", ["banter", "sweet", "bold", "secret"])).toBe("secret");
    expect(classifyTyped("Part of it was never pretend", ["honest", "allin", "heat", "dodge"])).toBe("honest");
    expect(classifyTyped("I stopped pretending since the zipper", ["honest", "allin", "heat", "dodge"])).toBe("allin");
    expect(classifyTyped("Ask me when the flights are back", ["honest", "allin", "heat", "dodge"])).toBe("dodge");
  });

  it("cleans input", () => {
    expect(cleanTyped("  hi\n\tthere \u0007 ")).toBe("hi there");
    expect(cleanTyped("x".repeat(500))).toHaveLength(240);
    expect(cleanTyped(42)).toBe("");
  });
});

describe("askHana", () => {
  let server: http.Server;
  let lastBody: Record<string, unknown> | null = null;
  let mode: "ok" | "bad-branch" | "error" = "ok";

  beforeAll(async () => {
    server = http.createServer((req, res) => {
      let raw = "";
      req.on("data", (c) => (raw += c));
      req.on("end", () => {
        lastBody = JSON.parse(raw);
        if (mode === "error") {
          res.writeHead(500, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: { message: "boom" } }));
          return;
        }
        const content = JSON.stringify(mode === "ok" ? { branch: "sweet", reply: "Hana: \"To blizzards. And to you, maybe. Jury's out.\"" } : { branch: "villain", reply: "Fine." });
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ id: "x", object: "chat.completion", created: 0, model: "mock", choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content } }] }));
      });
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  });
  afterAll(() => server.close());
  beforeEach(() => {
    vi.resetModules();
    lastBody = null;
    mode = "ok";
  });

  async function load(withKey: boolean) {
    if (withKey) {
      process.env.OPENAI_API_KEY = "sk-test-not-real";
      process.env.OPENAI_BASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}/v1`;
    } else {
      delete process.env.OPENAI_API_KEY;
      delete process.env.OPEN_AI_KEY;
      delete process.env.OPENAI_BASE_URL;
    }
    return import("@/lib/hana");
  }

  it("reads OPEN_AI_KEY when OPENAI_API_KEY is not set", async () => {
    const { aiEnabled, openAiKey } = await load(false);
    expect(aiEnabled()).toBe(false);
    process.env.OPEN_AI_KEY = "sk-fallback-not-real";
    expect(openAiKey()).toBe("sk-fallback-not-real");
    expect(aiEnabled()).toBe(true);
    process.env.OPENAI_API_KEY = "sk-primary-not-real";
    expect(openAiKey()).toBe("sk-primary-not-real");
    delete process.env.OPENAI_API_KEY;
    delete process.env.OPEN_AI_KEY;
  });

  it("falls back to the scripted reply with no key", async () => {
    const { askHana } = await load(false);
    const r = await askHana({ beat: "s01-b3", typed: "Thank you, glad you're here" });
    expect(r).toEqual({ branch: "sweet", reply: null, source: "script", reason: "no_api_key" });
    expect(lastBody).toBeNull();
  });

  it("asks the model in character, with the scene, branches and a strict schema", async () => {
    const { askHana } = await load(true);
    const r = await askHana({ beat: "s01-b3", typed: "To the blizzard", playerName: "Sam", pronouns: "they" });
    expect(r).toEqual({ branch: "sweet", reply: "To blizzards. And to you, maybe. Jury's out.", source: "ai" });
    const body = lastBody as { model: string; messages: { role: string; content: string }[]; response_format: { json_schema: { schema: { properties: { branch: { enum: string[] } } } } } };
    expect(body.model).toBe("gpt-5.4-mini");
    expect(body.messages[0].content).toMatch(/You are Hana Sato/);
    expect(body.messages[1].content).toMatch(/Act 1, scene 1 of 5: Last Seat at the Bar/);
    expect(body.messages[1].content).toMatch(/You can try again after the pretzel/);
    expect(body.messages[1].content).toMatch(/Next beat: .*half stool/);
    expect(body.messages[1].content).toMatch(/"""To the blizzard"""/);
    expect(body.messages[1].content).toMatch(/Sam/);
    expect(body.response_format.json_schema.schema.properties.branch.enum).toEqual(["banter", "sweet", "bold"]);
  });

  it("offers ally and cocky to the model in Scene 4", async () => {
    const { buildMessages } = await load(true);
    expect(buildMessages({ beat: "s04-b5", typed: "x" }).allowed).toEqual(["banter", "sweet", "ally", "cocky"]);
  });

  it("builds Act 2 prompts from the choice beat, with earlier choices as facts", async () => {
    const { buildMessages } = await load(true);
    const m = buildMessages({ beat: "s10-b3", typed: "x", flags: { borrowed_shirt: true, washroom_reaction: "lingered" } });
    expect(m.allowed).toEqual(["safe", "sweet", "bold"]);
    expect(m.user).toMatch(/Act 2, scene 6 of 9: Pillow Wall/);
    expect(m.user).toMatch(/borrowed ivory shirt/);
    expect(m.user).toMatch(/looked a beat too long/);
    expect(buildMessages({ beat: "s11-b4", typed: "x" }).allowed).toEqual(["ally", "cocky", "pathA", "pathB", "pathC"]);
    const after = buildMessages({ beat: "s11-cocky-3", typed: "x" });
    expect(after.allowed).toEqual(["pathA", "pathB", "pathC"]);
    expect(after.user).toMatch(/Rooftop soak/);
    expect(() => buildMessages({ beat: "s06-b1", typed: "x" })).toThrow();
  });

  it("builds Act 3 prompts from the choice beat", async () => {
    const { buildMessages } = await load(true);
    expect(buildMessages({ beat: "s08r-b3", typed: "x" }).allowed).toEqual(["banter", "sweet", "bold"]);
    expect(buildMessages({ beat: "s13a-b3", typed: "x" }).allowed).toEqual(["banter", "sweet", "bold"]);
    expect(buildMessages({ beat: "s15-b3", typed: "x" }).allowed).toEqual(["banter", "sweet", "bold", "cocky"]);
    expect(buildMessages({ beat: "s18-b3", typed: "x" }).allowed).toEqual(["honest", "allin", "heat", "dodge"]);
    expect(buildMessages({ beat: "s18-b3", typed: "x" }).user).toMatch(/Are we still pretending/);
  });

  it("ignores an invented branch and keeps the story moving", async () => {
    mode = "bad-branch";
    const { askHana } = await load(true);
    const r = await askHana({ beat: "s02-b4", typed: "I'm glad it's you" });
    expect(r.branch).toBe("sweet");
    expect(r.source).toBe("ai");
  });

  it("falls back to the script when the API errors", async () => {
    mode = "error";
    const { askHana } = await load(true);
    vi.spyOn(console, "error").mockImplementation(() => {});
    const r = await askHana({ beat: "s05-b3", typed: "one bed, flip for it?" });
    expect(r).toMatchObject({ branch: "bold", reply: null, source: "script", reason: "api_error" });
  });
});
