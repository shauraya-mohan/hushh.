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
      delete process.env.OPENAI_BASE_URL;
    }
    return import("@/lib/hana");
  }

  it("falls back to the scripted reply with no key", async () => {
    const { askHana } = await load(false);
    const r = await askHana({ scene: 1, typed: "Thank you, glad you're here" });
    expect(r).toEqual({ branch: "sweet", reply: null, source: "script", reason: "no_api_key" });
    expect(lastBody).toBeNull();
  });

  it("asks the model in character, with the scene, branches and a strict schema", async () => {
    const { askHana } = await load(true);
    const r = await askHana({ scene: 1, typed: "To the blizzard", playerName: "Sam", pronouns: "they" });
    expect(r).toEqual({ branch: "sweet", reply: "To blizzards. And to you, maybe. Jury's out.", source: "ai" });
    const body = lastBody as { model: string; messages: { role: string; content: string }[]; response_format: { json_schema: { schema: { properties: { branch: { enum: string[] } } } } } };
    expect(body.model).toBe("gpt-5.4-mini");
    expect(body.messages[0].content).toMatch(/You are Hana Sato/);
    expect(body.messages[1].content).toMatch(/Scene 1 of 5: Last Seat at the Bar/);
    expect(body.messages[1].content).toMatch(/Retakes available after the pretzel/);
    expect(body.messages[1].content).toMatch(/Next beat: .*half stool/);
    expect(body.messages[1].content).toMatch(/"""To the blizzard"""/);
    expect(body.messages[1].content).toMatch(/Sam/);
    expect(body.response_format.json_schema.schema.properties.branch.enum).toEqual(["banter", "sweet", "bold"]);
  });

  it("offers ally and cocky to the model in Scene 4", async () => {
    const { buildMessages } = await load(true);
    expect(buildMessages({ scene: 4, typed: "x" }).allowed).toEqual(["banter", "sweet", "ally", "cocky"]);
  });

  it("ignores an invented branch and keeps the story moving", async () => {
    mode = "bad-branch";
    const { askHana } = await load(true);
    const r = await askHana({ scene: 2, typed: "I'm glad it's you" });
    expect(r.branch).toBe("sweet");
    expect(r.source).toBe("ai");
  });

  it("falls back to the script when the API errors", async () => {
    mode = "error";
    const { askHana } = await load(true);
    vi.spyOn(console, "error").mockImplementation(() => {});
    const r = await askHana({ scene: 5, typed: "one bed, flip for it?" });
    expect(r).toMatchObject({ branch: "bold", reply: null, source: "script", reason: "api_error" });
  });
});
