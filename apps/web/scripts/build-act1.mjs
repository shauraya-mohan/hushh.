// Compiles stories/room-404/act1-script.md into src/story/act1.json.
// Run with `npm run story:build` after editing the script.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(here, "..");
const src = path.resolve(appRoot, "../../stories/room-404/act1-script.md");
const out = path.resolve(appRoot, "src/story/act1.json");
const imageDir = path.resolve(appRoot, "public/story/room-404/act1");

// Locations and times come from the walkthrough; the script only names the scenes.
const SCENE_META = {
  1: { location: "Gate 12 lounge", time: "Friday night", clock: "Friday, 9 PM", setting: "Airport lounge bar: brass-and-walnut bar, tarmac windows, a departures board overhead, snow outside." },
  2: { location: "Gate 12", time: "Friday night", clock: "Friday, 9:40 PM", setting: "Gate 12 boarding area: steel-and-leather seats, a red CANCELLED board, snow blasting the glass, crowds rushing one desk." },
  3: { location: "Airline service desk", time: "Friday night", clock: "Friday, 10:15 PM", setting: "Airline rebooking desk: velvet queue ropes, hotel voucher envelopes, stranded passengers. Only couples get the last hotel beds." },
  4: { location: "Hotel lobby", time: "Friday night", clock: "Friday, 11:40 PM", setting: "Boutique mountain-hotel lobby: carved reception desk, tall mirror behind the counter, stone fireplace, snow at the revolving door. Odile, the night concierge, is checking you in." },
  5: { location: "Room 404", time: "After midnight", clock: "Saturday, 12:10 AM", setting: "Room 404 at night: one king bed, a knocking radiator, frosted window, a bathroom door whose latch sticks." },
};

// Placeholder video slots from the walkthrough asset plan. src stays null until clips exist.
const VIDEO_SLOTS = {
  "s01-b1": "V01",
  "s04-b1": "V02",
  "s05-b1": "V00",
};

const CHOICE_TONE = { banter: "banter", sweet: "sweet", bold: "bold", ally: "banter", cocky: "bold" };
const CHOICE_FLAGS = { "4:ally": { odile_ally: true } };
const SPEAKERS = { HANA: "Hana", ODILE: "Odile", AGENT: "Agent", YOU: "You", NARR: null };

function parseEffects(tag) {
  const effects = { tension: 0, connection: 0, flags: {} };
  if (!tag) return effects;
  const t = tag.match(/T([+-]\d+)/);
  const c = tag.match(/C([+-]\d+)/);
  if (t) effects.tension = Number(t[1]);
  if (c) effects.connection = Number(c[1]);
  const lies = tag.match(/lies_caught\s*\+(\d+)/);
  if (lies) effects.flags.lies_caught = Number(lies[1]);
  return effects;
}

function splitNarrationAndQuote(text) {
  if (text.startsWith('"')) return [null, text];
  const q = text.indexOf('"');
  if (q === -1) return [text, null];
  return [text.slice(0, q).trim(), text.slice(q).trim()];
}

function unquote(s) {
  return s.replace(/^"(.*)"$/s, "$1");
}

function parseLine(raw) {
  const tagMatch = raw.match(/\s*\[([^\]]+)\]\s*$/);
  const text0 = tagMatch ? raw.slice(0, tagMatch.index).trim() : raw.trim();
  const m = text0.match(/^([A-Z]+)(?:\s*\(([^)]*)\))?:\s*(.*)$/s);
  if (!m || !(m[1] in SPEAKERS)) return [{ kind: "narration", text: text0 }];
  const [, who, direction, text] = m;
  if (who === "NARR") return [{ kind: "narration", text }];
  if (who === "YOU") {
    return [{ kind: "you", speaker: "You", ...(direction ? { direction } : {}), text: unquote(text), ...(tagMatch ? { echo: true } : {}) }];
  }
  const [narr, quote] = splitNarrationAndQuote(text);
  const lines = [];
  if (narr) lines.push({ kind: "narration", text: narr });
  if (quote) lines.push({ kind: "dialogue", speaker: SPEAKERS[who], ...(direction ? { direction } : {}), text: unquote(quote) });
  return lines;
}

function build() {
  const md = readFileSync(src, "utf8").split("\n");
  const scenes = [];
  const beats = {};
  let scene = null;
  let section = null; // "opening" | "choice" | branch key
  let beat = null;
  const branchOrder = {}; // scene -> { branch -> [beatIds] }
  const openingOrder = {}; // scene -> [beatIds]

  for (const line of md) {
    let m;
    if ((m = line.match(/^## Scene (\d+): (.+)$/))) {
      const n = Number(m[1]);
      scene = { n, id: `s${String(n).padStart(2, "0")}`, title: m[2].trim(), ...SCENE_META[n], choices: [] };
      scenes.push(scene);
      openingOrder[n] = [];
      branchOrder[n] = {};
      section = null;
      beat = null;
      continue;
    }
    if (line.startsWith("## ")) {
      scene = null;
      continue;
    }
    if (!scene) continue;
    if (/^### Opening beats/.test(line)) { section = "opening"; beat = null; continue; }
    if (/^### Choice/.test(line)) { section = "choice"; beat = null; continue; }
    if ((m = line.match(/^### After choosing (\w+)/))) {
      section = m[1].toLowerCase();
      branchOrder[scene.n][section] = [];
      beat = null;
      continue;
    }
    if ((m = line.match(/^\*\*\d+\. `([a-z0-9-]+)`\*\*/))) {
      const id = m[1];
      beat = {
        id,
        scene: scene.n,
        branch: section === "opening" ? null : section,
        image: `/story/room-404/act1/${id}.jpg`,
        lines: [],
        next: null,
      };
      if (VIDEO_SLOTS[id]) beat.video = { slot: VIDEO_SLOTS[id], src: null };
      beats[id] = beat;
      if (section === "opening") openingOrder[scene.n].push(id);
      else branchOrder[scene.n][section].push(id);
      continue;
    }
    if (beat && (m = line.match(/^\*Face: (.+)\*\s*$/))) {
      beat.face = m[1].trim();
      continue;
    }
    if (section === "choice" && (m = line.match(/^- \*\*(\w+)\*\*: YOU \((\w+)\): (.*?)\s*\[([^\]]+)\]\s*$/))) {
      const key = m[1].toLowerCase();
      const effects = parseEffects(m[4]);
      Object.assign(effects.flags, CHOICE_FLAGS[`${scene.n}:${key}`] ?? {});
      scene.choices.push({ key, tone: CHOICE_TONE[key], text: unquote(m[3].trim()), quoted: m[3].trim().startsWith('"'), effects });
      continue;
    }
    if (beat && line.startsWith("- ")) {
      beat.lines.push(...parseLine(line.slice(2)));
    }
  }

  scenes.forEach((s, i) => {
    const nextScene = scenes[i + 1];
    const rejoin = nextScene ? openingOrder[nextScene.n][0] : null;
    const opening = openingOrder[s.n];
    opening.forEach((id, j) => (beats[id].next = opening[j + 1] ?? null));
    const choiceBeat = opening[opening.length - 1];
    beats[choiceBeat].choicePoint = true;
    s.firstBeat = opening[0];
    s.choiceBeat = choiceBeat;
    s.openingBeats = opening.length;
    s.branchBeats = {};
    for (const c of s.choices) {
      const ids = branchOrder[s.n][c.key];
      if (!ids?.length) throw new Error(`Scene ${s.n} choice ${c.key} has no branch beats`);
      c.next = ids[0];
      s.branchBeats[c.key] = ids.length;
      ids.forEach((id, j) => {
        beats[id].next = ids[j + 1] ?? rejoin;
        if (j === ids.length - 1 && !rejoin) beats[id].actEnd = true;
      });
    }
  });

  for (const b of Object.values(beats)) {
    if (!existsSync(path.join(imageDir, `${b.id}.jpg`))) throw new Error(`Missing image for beat ${b.id}`);
    if (!b.lines.length) throw new Error(`Beat ${b.id} has no lines`);
  }

  const story = {
    id: "room-404",
    act: 1,
    actTitle: "Gate 12 and the lie",
    actSubtitle: "Act 1, Friday night",
    start: scenes[0].firstBeat,
    initialStats: { tension: 5, connection: 5 },
    scenes,
    beats,
  };
  writeFileSync(out, JSON.stringify(story, null, 2) + "\n");
  console.log(`Wrote ${Object.keys(beats).length} beats across ${scenes.length} scenes to ${path.relative(appRoot, out)}`);
}

build();
