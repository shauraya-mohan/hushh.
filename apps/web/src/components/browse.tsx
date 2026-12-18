"use client";

import Link from "next/link";
import { getBeat, getScene, meter, story } from "@/story/engine";
import { useSave } from "@/lib/storage";
import { Bolt, Heart } from "./icons";
import { SceneSegments } from "./catalog";

/** Continue-playing card for Room 404, driven by the local save. */
export function ContinueCard({ compact = false }: { compact?: boolean }) {
  const [save, , hydrated] = useSave();
  const valid = hydrated && save && story.beats[save.beatId];
  const beat = valid ? getBeat(save.beatId) : null;
  const scene = beat ? getScene(beat.scene) : null;
  const title = !valid ? "Room 404" : save.finished ? "Room 404, Act 1 done" : "Room 404";
  const detail = !valid
    ? "Act 1, scene 1 of 5. The lounge bar, and a stranger on your stool."
    : save.finished
      ? "Act 1 complete. Act 2 is coming soon."
      : `Act 1, scene ${scene!.n} of 5. ${scene!.title}.`;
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
        <SceneSegments current={valid ? (save.finished ? 6 : scene!.n) : 1} total={5} frac={valid ? 0.5 : 0} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span className="chip conn"><Heart />Connection {meter(valid ? save.stats.connection : story.initialStats.connection)}</span>
          <span className="chip tens"><Bolt />Tension {meter(valid ? save.stats.tension : story.initialStats.tension)}</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link className="btn lift" href="/play/room-404" style={{ height: 48, fontSize: 17 }}>{valid && !save.finished && save.path.length > 1 ? "Resume" : save?.finished ? "Replay" : "Play"}</Link>
          {valid && save.path.length > 1 && <Link className="btn2" href="/play/room-404?new=1" style={{ height: 48, fontSize: 16 }}>Start over</Link>}
        </div>
      </div>
    </div>
  );
}
