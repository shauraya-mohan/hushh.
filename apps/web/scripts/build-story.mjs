// Compiles stories/room-404/act*-script.md into src/story/room-404.json.
// Run with `npm run story:build` after editing a script.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(here, "..");
const storyDir = path.resolve(appRoot, "../../stories/room-404");
const out = path.resolve(appRoot, "src/story/room-404.json");
const publicDir = path.resolve(appRoot, "public");

const ACTS = [
  { n: 1, file: "act1-script.md", title: "Gate 12 and the lie", subtitle: "Act 1, Friday night" },
  { n: 2, file: "act2-script.md", title: "Ground rules and the morning after", subtitle: "Act 2, late Friday to Saturday morning" },
  { n: 3, file: "act3-script.md", title: "Playing the couple", subtitle: "Act 3, Saturday afternoon to 2 AM" },
];

// Locations and times come from the walkthrough; the scripts only name the scenes.
// `time` is the short label shown in the player, `clock` the exact time given to the model.
const SCENE_META = {
  "1": { location: "Gate 12 lounge", time: "Friday night", clock: "Friday, 9 PM", setting: "Airport lounge bar: brass-and-walnut bar, tarmac windows, a departures board overhead, snow outside." },
  "2": { location: "Gate 12", time: "Friday night", clock: "Friday, 9:40 PM", setting: "Gate 12 boarding area: steel-and-leather seats, a red CANCELLED board, snow blasting the glass, crowds rushing one desk." },
  "3": { location: "Airline service desk", time: "Friday night", clock: "Friday, 10:15 PM", setting: "Airline rebooking desk: velvet queue ropes, hotel voucher envelopes, stranded passengers. Only couples get the last hotel beds." },
  "4": { location: "Hotel lobby", time: "Friday night", clock: "Friday, 11:40 PM", setting: "Boutique mountain-hotel lobby: carved reception desk, tall mirror behind the counter, stone fireplace, snow at the revolving door. Odile, the night concierge, is checking you in." },
  "5": { location: "Room 404", time: "After midnight", clock: "Saturday, 12:10 AM", setting: "Room 404 at night: one king bed, a knocking radiator, frosted window, a bathroom door whose latch sticks." },
  "6": { location: "Room 404", time: "After midnight", clock: "Saturday, 12:30 AM", setting: "Room 404, lamp-lit: hotel stationery and a pen on the bedspread, her phone buzzing on the nightstand. One bed, and rules to write." },
  "7": { location: "Room 404, the floor", time: "After midnight", clock: "Saturday, 1:15 AM", setting: "Room 404 floor between the bed and the radiator: minibar snacks on a room-service tray, two glasses, lamp glow on the carpet. A game of two truths and a lie." },
  "8": { location: "The bathroom door", time: "2 AM", clock: "Saturday, 2 AM", setting: "Room 404 bathroom seen from the doorway: dark wood door ajar, frosted shower, fogged mirror, steam. The knocking radiator drowned out the shower and the sticking latch gave way. Keep it PG-13." },
  "8B": { location: "Room 404", time: "2:15 AM", clock: "Saturday, 2:15 AM", setting: "Room 404 after the shower: steam from the bathroom door, the king bed, snow at the window. Hana wears the plush white hotel bathrobe, loosely tied. Keep it PG-13." },
  "9": { location: "Room 404", time: "2:30 AM", clock: "Saturday, 2:30 AM", setting: "Room 404 by the wardrobe: her snow-soaked jacket with a frozen zipper, your open suitcase, an ivory shirt on top." },
  "10": { location: "Room 404", time: "3 AM to dawn", clock: "Saturday, 3 AM to dawn", setting: "Room 404: a pillow wall down the middle of the king bed at night; at dawn the pillows are on the floor and cobalt snowlight lies across the sheets. She wears your borrowed ivory shirt." },
  "10C": { location: "Room 404", time: "Saturday morning", clock: "Saturday, 7:30 AM", setting: "Room 404 at 7:30 AM: cobalt snowlight, a folded hotel bathrobe at the foot of the bed, an armchair by the window. She wears the bathrobe loosely over your borrowed ivory shirt. Keep it PG-13." },
  "10B": { location: "Room 404 bathroom", time: "Saturday morning", clock: "Saturday, 8 AM", setting: "Room 404 bathroom in morning light: mirror half fogged, two toothbrushes, the sticking latch propped with a slipper." },
  "11": { location: "Breakfast room", time: "Saturday morning", clock: "Saturday, 9 AM", setting: "Hotel breakfast room: long tables, copper coffee urns, snow-buried pines through tall windows. Odile brings a honeymoon basket and the Couples' Itinerary. Hana hides your shirt cuffs under her coat sleeves." },
  "13A": { location: "Snowy terrace", time: "Saturday afternoon", clock: "Saturday, 2 PM", setting: "Covered wooden walkway along the hotel's snowy terrace: snow-laden pines, warm string lights, breath fogging, the mountain dropping away. Forty metres toward the glass stairwell up to the rooftop pool, and one pair of gloves. Hana wears her coat and scarf." },
  "13B": { location: "Snowy terrace", time: "Saturday afternoon", clock: "Saturday, 2 PM", setting: "Covered wooden walkway along the hotel's snowy terrace: snow-laden pines, warm string lights, breath fogging. Forty metres along the book-lined corridor toward the library, and one pair of gloves. Hana wears her coat and scarf." },
  "13C": { location: "Snowy terrace", time: "Saturday afternoon", clock: "Saturday, 2 PM", setting: "Covered wooden walkway along the hotel's snowy terrace: snow-laden pines, warm string lights, breath fogging. Forty metres past the fireplace lounge toward the games room, and one pair of gloves. Hana wears her coat and scarf." },
  "14A": { location: "Rooftop pool", time: "Saturday afternoon", clock: "Saturday, 4 PM to 9:45 PM", setting: "Heated rooftop pool in the snow: steaming turquoise water, snow on cedar loungers, lamps with golden halos, glass wind screens, mountains in whiteout. Hana wears a dark charcoal knit midi dress, bare feet in the water." },
  "14B": { location: "Library fireside", time: "Saturday afternoon", clock: "Saturday, 4 PM to 9:45 PM", setting: "Hotel library: floor-to-ceiling bookshelves, stone fireplace, two worn leather armchairs, a chessboard nobody plays, green-shaded reading lamps. Hana in a black mock-neck and charcoal skirt." },
  "14C": { location: "Games room", time: "Saturday afternoon", clock: "Saturday, 4 PM to 9:45 PM", setting: "Hotel games room: billiard table under a green lamp, dartboard, leather banquette, drinks trolley, snow at the windows. Theo is chalking a cue. Hana in a black mock-neck and charcoal skirt." },
  "15": { location: "Hotel bar", time: "Saturday night", clock: "Saturday, 10:15 PM", setting: "Hotel bar at night: bottle shelves glowing amber, candles, coupe glasses, Ruben's brass service bell on the counter, snow on the windows. Theo is loud enough for the whole room. Hana in a black mock-neck and charcoal skirt." },
  "16": { location: "Hotel bar", time: "Saturday night", clock: "Saturday, 11 PM", setting: "Hotel bar emptying out: two glasses of water set down in perfect symmetry, candles low, chairs up on tables at the far end. Ruben behind the bar." },
  "17": { location: "Room 404", time: "Saturday night", clock: "Saturday, 11:45 PM to midnight", setting: "Room 404 at night, then blackout: snow melting off coats, the dry ivory shirt, the hotel bathrobe slipped loosely off one shoulder, then only cobalt snowlight and one spare blanket. Keep it PG-13." },
  "18": { location: "Room 404", time: "2 AM", clock: "Sunday, 2 AM", setting: "Room 404 window seat at 2 AM: power still out, snowlight on the glass, the recorder lying between you, one blanket. She wears the borrowed ivory shirt." },
};

// Video slots from the walkthrough asset plan. src: null keeps the still until a clip exists.
const VIDEO = {
  "s04-b1": { slot: "V02", src: "/story/room-404/video/s04-checkin-whisper-480p.mp4" },
  "s05-b1": { slot: "V00", src: null },
  "s08r-b1": { slot: "R1", src: "/story/room-404/video/robe-1-found-the-bathrobe-480p.mp4" },
  "s08r-b2": { slot: "R2", src: "/story/room-404/video/robe-2-eyes-up-here-480p.mp4" },
  "s10r-b1": { slot: "R3", src: "/story/room-404/video/robe-3-armour-morning-480p.mp4" },
  "s13a-b1": { slot: "V13", src: "/story/room-404/video/act3-snow-walk-hana-480p.mp4" },
  "s13b-b1": { slot: "V13", src: "/story/room-404/video/act3-snow-walk-hana-480p.mp4" },
  "s13c-b1": { slot: "V13", src: "/story/room-404/video/act3-snow-walk-hana-480p.mp4" },
};

// The intro clip plays once before Act 1's first beat.
const INTRO = {
  id: "intro",
  image: "/story/room-404/act1/s01-b1.jpg",
  video: { slot: "V01", src: "/story/room-404/video/intro-room404-setup-480p.mp4", once: true },
  lines: [{ kind: "narration", text: "Friday night. A whiteout is coming for Gate 12." }],
};

// Choice keys that are not a plain tone, mapped to the tone tag the player shows (walkthrough tone families).
const KEY_TONE = {
  observant: "banter",
  respectful: "banter",
  joke: "banter",
  safe: "banter",
  ally: "banter",
  cocky: "bold",
  lingered: "bold",
  ruben: "banter",
  secret: "sweet",
  honest: "banter",
  allin: "sweet",
  heat: "bold",
  dodge: "banter",
};
const KEY_LABEL = { pathA: "Rooftop", pathB: "Fireside", pathC: "Bar", allin: "All-in", ruben: "Ruben" };
// Act 1's script doesn't spell out the odile_ally flag on the Scene 4 ally choice; the walkthrough does.
const EXTRA_FLAGS = { "4:ally": { odile_ally: true } };
const SPEAKERS = { HANA: "Hana", ODILE: "Odile", AGENT: "Agent", THEO: "Theo", RUBEN: "Ruben", YOU: "You", NARR: null };
// Scene 11's path pick opens the matching Act 3 snow walk.
const PATH_START = { pathA: "13A", pathB: "13B", pathC: "13C" };

function normKey(raw) {
  const s = raw.toLowerCase().replace(/\(optional\)/, "").trim();
  const p = s.match(/^path ([abc])\b/);
  if (p) return `path${p[1].toUpperCase()}`;
  return s.split(/\s+/)[0];
}

const titleCase = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function parseValue(v) {
  if (v === "true") return true;
  if (v === "false") return false;
  if (/^-?\d+$/.test(v)) return Number(v);
  return v;
}

export function parseEffects(tag) {
  const effects = { tension: 0, connection: 0, flags: {} };
  if (!tag) return effects;
  for (const part of tag.split(",").map((p) => p.trim())) {
    for (const tok of part.split(/\s+(?=[TC][+-]\d)/)) {
      let m;
      if ((m = tok.match(/^T([+-]\d+)$/))) effects.tension = Number(m[1]);
      else if ((m = tok.match(/^C([+-]\d+)$/))) effects.connection = Number(m[1]);
      else if ((m = tok.match(/^(\w+)\s*\+(\d+)$/))) effects.flags[m[1]] = Number(m[2]);
      else if ((m = tok.match(/^(\w+)\s*=\s*(\w+)$/))) effects.flags[m[1]] = parseValue(m[2]);
      else throw new Error(`Unrecognised effect "${tok}" in [${tag}]`);
    }
  }
  return effects;
}

const unquote = (s) => s.replace(/^"(.*)"$/s, "$1");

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
  if (!text.includes('"')) return [{ kind: "narration", text }];
  // Alternate action and speech: `"Spam." It buzzes again.` becomes a dialogue line then a narration line.
  const parts = text.split('"');
  if (parts.length % 2 === 0) throw new Error(`Unbalanced quotes in: ${raw}`);
  const lines = [];
  let first = true;
  parts.forEach((p, i) => {
    const t = p.trim().replace(/^,\s*/, "");
    if (!t) return;
    if (i % 2 === 0) lines.push({ kind: "narration", text: t });
    else {
      lines.push({ kind: "dialogue", speaker: SPEAKERS[who], ...(direction && first ? { direction } : {}), text: t });
      first = false;
    }
  });
  return lines;
}

function parseAct(act, startIndex) {
  const md = readFileSync(path.join(storyDir, act.file), "utf8").replace(/\r/g, "").split("\n");
  const scenes = [];
  const beats = {};
  let scene = null;
  let section = null;
  let beat = null;

  for (const line of md) {
    let m;
    if ((m = line.match(/^## Scene (\d+[A-Z]?): (.+)$/))) {
      const label = m[1];
      const meta = SCENE_META[label];
      if (!meta) throw new Error(`No SCENE_META for scene ${label}`);
      scene = {
        n: startIndex + scenes.length,
        label,
        id: `s${label.replace(/^(\d)(?!\d)/, "0$1").toLowerCase()}`,
        act: act.n,
        title: m[2].trim(),
        ...meta,
        choices: [],
        opening: [],
        branches: {},
        branchThen: {},
        rejoin: null,
      };
      scenes.push(scene);
      section = null;
      beat = null;
      continue;
    }
    if (line.startsWith("## ")) { scene = null; continue; }
    if (!scene) continue;
    if (/^### Opening beats/.test(line)) { section = "opening"; beat = null; continue; }
    if (/^### Choice/.test(line)) { section = "choice"; beat = null; continue; }
    if ((m = line.match(/^### After choosing (.+)$/))) {
      section = normKey(m[1]);
      scene.branches[section] = [];
      beat = null;
      continue;
    }
    if ((m = line.match(/^\*\*\d+\. `([a-zA-Z0-9-]+)`\*\*/))) {
      const id = m[1];
      if (beats[id]) throw new Error(`Duplicate beat id ${id}`);
      beat = { id, act: act.n, scene: scene.n, branch: section === "opening" ? null : section, image: `/story/room-404/act${act.n}/${id}.jpg`, lines: [], next: null };
      if (VIDEO[id]) beat.video = VIDEO[id];
      beats[id] = beat;
      (section === "opening" ? scene.opening : scene.branches[section]).push(id);
      continue;
    }
    if (beat && (m = line.match(/^\*Face: (.+)\*\s*$/))) { beat.face = m[1].trim(); continue; }
    if (section && section !== "opening" && section !== "choice" && /^\*Then: the path/.test(line)) {
      scene.branchThen[section] = "paths";
      continue;
    }
    if ((m = line.match(/^\*Rejoins: Scene (\d+[A-Z]?):/))) {
      scene.rejoin = m[1];
      continue;
    }
    if (section === "choice" && (m = line.match(/^- \*\*([^*]+)\*\*: YOU \(([^)]+)\): (.*?)\s*\[([^\]]+)\]\s*$/))) {
      const key = normKey(m[1]);
      const voice = m[2].replace(/,?\s*optional/, "").trim().toLowerCase();
      const tone = ["banter", "sweet", "bold"].includes(voice) ? voice : KEY_TONE[key];
      if (!tone) throw new Error(`No tone for choice ${key} in scene ${scene.label}`);
      const effects = parseEffects(m[4]);
      Object.assign(effects.flags, EXTRA_FLAGS[`${scene.label}:${key}`] ?? {});
      const label = KEY_LABEL[key] ?? titleCase(key);
      scene.choices.push({ key, tone, label, text: unquote(m[3].trim()), quoted: m[3].trim().startsWith('"'), effects, ...(/optional/.test(m[1] + m[2]) ? { optional: true } : {}) });
      continue;
    }
    if (beat && line.startsWith("- ")) beat.lines.push(...parseLine(line.slice(2)));
  }
  return { scenes, beats };
}

function build() {
  const scenes = [];
  const beats = {};
  const acts = [];
  for (const act of ACTS) {
    const parsed = parseAct(act, scenes.length + 1);
    scenes.push(...parsed.scenes);
    Object.assign(beats, parsed.beats);
    acts.push({ n: act.n, title: act.title, subtitle: act.subtitle, scenes: parsed.scenes.map((s) => s.n), start: parsed.scenes[0].opening[0] });
  }

  const byLabel = Object.fromEntries(scenes.map((s) => [s.label, s]));
  scenes.forEach((s, i) => {
    const nextScene = s.rejoin ? byLabel[s.rejoin] : scenes[i + 1];
    if (s.rejoin && !nextScene) throw new Error(`Scene ${s.label} rejoins unknown scene ${s.rejoin}`);
    const sameAct = nextScene && nextScene.act === s.act;
    const rejoin = nextScene ? nextScene.opening[0] : null;
    s.opening.forEach((id, j) => (beats[id].next = s.opening[j + 1] ?? null));
    const choiceBeat = s.opening[s.opening.length - 1];
    const optionalKeys = s.choices.filter((c) => c.optional).map((c) => c.key);
    const mainKeys = s.choices.filter((c) => !c.optional).map((c) => c.key);
    beats[choiceBeat].choices = s.choices.map((c) => c.key);
    s.firstBeat = s.opening[0];
    s.choiceBeat = choiceBeat;
    s.openingBeats = s.opening.length;
    s.branchBeats = {};
    for (const c of s.choices) {
      const ids = s.branches[c.key];
      if (!ids?.length) throw new Error(`Scene ${s.label} choice ${c.key} has no branch beats`);
      c.next = ids[0];
      s.branchBeats[c.key] = ids.length;
      ids.forEach((id, j) => {
        const last = j === ids.length - 1;
        if (!last) return void (beats[id].next = ids[j + 1]);
        if (s.branchThen[c.key] === "paths") {
          beats[id].next = null;
          beats[id].choices = mainKeys;
          return;
        }
        const pathLabel = PATH_START[c.key];
        const pathStart = pathLabel ? byLabel[pathLabel]?.opening[0] : null;
        beats[id].next = pathStart ?? rejoin;
        if (pathStart) beats[id].actEnd = s.act;
        else if (!sameAct) beats[id].actEnd = s.act;
      });
    }
    if (optionalKeys.length && !optionalKeys.every((k) => s.branchThen[k] === "paths")) {
      throw new Error(`Scene ${s.label}: optional choices must lead back to the path choice`);
    }
    delete s.opening;
    delete s.branches;
    delete s.branchThen;
    delete s.rejoin;
  });

  for (const b of Object.values(beats)) {
    if (!existsSync(path.join(publicDir, b.image))) throw new Error(`Missing image for beat ${b.id} (${b.image})`);
    if (b.video?.src && !existsSync(path.join(publicDir, b.video.src))) throw new Error(`Missing video for beat ${b.id}`);
    if (!b.lines.length) throw new Error(`Beat ${b.id} has no lines`);
    for (const l of b.lines) {
      if (l.kind === "you" && l.echo) {
        const sc = scenes[b.scene - 1];
        const choice = sc.choices.find((c) => c.key === b.branch);
        if (choice) l.direction = choice.label;
      }
    }
  }

  const intro = { ...INTRO, act: 1, scene: 1, branch: null, next: acts[0].start };
  beats[intro.id] = intro;
  acts[0].start = intro.id;

  const story = {
    id: "room-404",
    title: "Room 404",
    start: intro.id,
    initialStats: { tension: 5, connection: 5 },
    acts,
    scenes,
    beats,
  };
  writeFileSync(out, JSON.stringify(story, null, 2) + "\n");
  const count = Object.keys(beats).length;
  console.log(`Wrote ${count} beats (incl. intro) across ${scenes.length} scenes in ${acts.length} acts to ${path.relative(appRoot, out)}`);
}

build();
