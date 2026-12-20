"use client";

import Link from "next/link";
import { actPosition, getBeat, getScene, loadState, meter, story } from "@/story/engine";
import { useSave } from "@/lib/storage";
import { Bolt, Heart } from "./icons";
import { SceneSegments } from "./catalog";

/** Continue-playing card for Room 404, driven by the local save. */
export function ContinueCard({ compact = false }: { compact?: boolean }) {
  const [raw, , hydrated] = useSave();
  const save = hydrated ? loadState(raw) : null;
  const beat = save ? getBeat(save.beatId) : null;
  const scene = beat ? getScene(beat.scene) : null;
  const pos = scene ? actPosition(scene.n) : null;
  const started = Boolean(save && save.path.length > 2);
  const title = save?.finished ? `Room 404, Act ${save.actBreak ?? 3} done` : save?.actBreak ? `Room 404, Act ${save.actBreak} done` : "Room 404";
  const detail = !save || !scene || !pos
    ? "Act 1, scene 1 of 5. The lounge bar, and a stranger on your stool."
    : save.finished
      ? "Act 3 complete. Act 4 is being written; your path is saved."
      : save.actBreak
        ? `Act ${save.actBreak} complete. Act ${save.actBreak + 1} is ready.`
        : `Act ${pos.act.n}, scene ${pos.index} of ${pos.count}. ${scene.title}.`;
  const segTotal = pos?.count ?? 5;
  const segCurrent = !pos ? 1 : save?.actBreak ? segTotal + 1 : pos.index;
  return (
    <div style={{ flex: 1, display: "flex", gap: 20, alignItems: "stretch" }}>
      <Link href="/play/room-404" aria-label="Resume Room 404" style={{ flexShrink: 0, display: "block" }}>
        <div className="cover" style={{ width: compact ? 130 : 160, height: "100%", minHeight: compact ? 200 : 230 }}>
          <img className="pic" src={beat?.image ?? "/brand/scene-hana.jpg"} alt="" style={{ objectPosition: "50% 15%" }} />
        </div>
      </Link>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <div className="d" style={{ fontSize: compact ? 26 : 32, lineHeight: compact ? "28px" : "34px" }}>{title}</div>
          <div className="meta" style={{ fontSize: 14, marginTop: 6 }}>{detail}</div>
        </div>
        <SceneSegments current={segCurrent} total={segTotal} frac={save ? 0.5 : 0} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span className="chip conn"><Heart />Connection {meter(save ? save.stats.connection : story.initialStats.connection)}</span>
          <span className="chip tens"><Bolt />Tension {meter(save ? save.stats.tension : story.initialStats.tension)}</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link className="btn lift" href="/play/room-404" style={{ height: 48, fontSize: 17 }}>{save?.finished ? "See your ending" : started ? "Resume" : "Play"}</Link>
          {started && <Link className="btn2" href="/play/room-404?new=1" style={{ height: 48, fontSize: 16 }}>Start over</Link>}
        </div>
      </div>
    </div>
  );
}
