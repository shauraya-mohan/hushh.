"use client";

import { useRef, useState } from "react";
import { Play } from "@/components/icons";

const SRC = "/story/room-404/video/intro-room404-setup-480p.mp4";

export function Trailer() {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div style={{ position: "relative", aspectRatio: "9 / 13", maxWidth: 360, width: "100%", borderRadius: 200, overflow: "hidden", border: "2px solid rgba(255,245,242,.2)", boxShadow: "0 40px 100px rgba(8,5,16,.5)", justifySelf: "center", background: "var(--plum)" }}>
      {playing && !failed ? (
        <video
          ref={ref}
          className="pic"
          src={SRC}
          poster="/brand/scene-hana.jpg"
          autoPlay
          playsInline
          controls
          onError={() => setFailed(true)}
          onEnded={() => setPlaying(false)}
          style={{ objectFit: "cover" }}
        />
      ) : (
        <>
          <img className="pic" src="/brand/scene-hana.jpg" alt="Hana leans in close, one hand on your sleeve" style={{ objectPosition: "50% 0%" }} />
          {!failed && (
            <button
              className="btn2"
              type="button"
              onClick={() => setPlaying(true)}
              style={{ position: "absolute", left: "50%", bottom: 28, transform: "translateX(-50%)", height: 44, fontSize: 15, background: "rgba(255,245,242,.92)", color: "var(--plum)", whiteSpace: "nowrap" }}
            >
              <Play size={14} />Watch trailer
            </button>
          )}
        </>
      )}
    </div>
  );
}
