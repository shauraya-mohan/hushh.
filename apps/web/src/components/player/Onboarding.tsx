"use client";

import Link from "next/link";
import { useState } from "react";
import type { Profile, Pronouns } from "@/lib/storage";
import { Back, Pencil, Play, Wave } from "../icons";

type Step = "age" | "under" | "name" | "how";

export function Onboarding({ profile, onDone }: { profile: Profile; onDone: (p: Profile) => void }) {
  const [step, setStep] = useState<Step>(profile.ageConfirmed ? "name" : "age");
  const [name, setName] = useState(profile.name);
  const [pronouns, setPronouns] = useState<Pronouns>(profile.pronouns);
  const [sound, setSound] = useState(profile.sound);

  return (
    <div className="player-bg">
      <div className="shell">
        <span className="rail" />
        <main className="capsule">
          {step === "age" && (
            <div className="ob" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span className="wordmark">hushh<span>.</span></span>
                <div className="pills3" aria-hidden="true">
                  <div style={{ width: 84, height: 200 }}><img className="pic" src="/brand/cover-umbrella.jpg" alt="" /></div>
                  <div style={{ width: 104, height: 240 }}><img className="pic" src="/story/room-404/act1/s01-b1.jpg" alt="" /></div>
                  <div style={{ width: 84, height: 200 }}><img className="pic" src="/brand/cover-aquarium.jpg" alt="" /></div>
                </div>
                <h1 style={{ alignSelf: "stretch" }}>Stories for grown-ups.</h1>
                <p className="lede" style={{ alignSelf: "stretch" }}>Hushh is flirty, PG-13 fiction written for adults. Confirm your age to start playing.</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
                <button className="btn" type="button" onClick={() => setStep("name")}>I&apos;m 18 or older</button>
                <button className="btn2" type="button" onClick={() => setStep("under")}>I&apos;m under 18</button>
                <p className="meta" style={{ textAlign: "center", margin: "6px 0 0" }}>By continuing you agree to the Terms and Privacy Policy.</p>
              </div>
            </div>
          )}

          {step === "under" && (
            <div className="ob" style={{ justifyContent: "center", gap: 18 }}>
              <h1>Come back on your 18th.</h1>
              <p className="lede">Hushh stories are written for adults. We&apos;ll keep Room 404 warm for you.</p>
              <Link className="btn2" href="/">Back to explore</Link>
            </div>
          )}

          {step === "name" && (
            <form
              className="ob"
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim()) setStep("how");
              }}
            >
              <div className="ob-top">
                <button type="button" className="gl-strong round" aria-label="Back" onClick={() => setStep("age")}><Back /></button>
                <div className="ob-steps" aria-hidden="true"><span className="on" /><span /><span /></div>
              </div>
              <h1>What should Hana call you?</h1>
              <label className="f" htmlFor="ob-name">Your name in stories</label>
              <input id="ob-name" className="name" value={name} maxLength={24} autoComplete="given-name" onChange={(e) => setName(e.target.value)} placeholder="Sam" autoFocus />
              <span className="f" style={{ display: "block", fontSize: 13, fontWeight: 700, color: "var(--mist)", margin: "22px 0 8px" }}>Stories refer to you as</span>
              <div className="seg3" role="group" aria-label="Stories refer to you as">
                {(["she", "he", "they"] as const).map((p) => (
                  <button key={p} type="button" aria-pressed={pronouns === p} onClick={() => setPronouns(p)}>{p[0].toUpperCase() + p.slice(1)}</button>
                ))}
              </div>
              <p className="meta" style={{ marginTop: 14 }}>Only used inside stories. Change it any time in your library.</p>
              <button className="btn" type="submit" disabled={!name.trim()} style={{ marginTop: "auto" }}>Continue</button>
            </form>
          )}

          {step === "how" && (
            <div className="ob">
              <div className="ob-top">
                <button type="button" className="gl-strong round" aria-label="Back" onClick={() => setStep("name")}><Back /></button>
                <div className="ob-steps" aria-hidden="true"><span className="on" /><span className="on" /><span /></div>
              </div>
              <h1>Three things, then you&apos;re in.</h1>
              <div className="how">
                <div><span className="ic"><Play size={16} /></span><span><strong>Watch the beat</strong><span className="t">Each scene is a short run of moments. Tap anywhere to move on.</span></span></div>
                <div><span className="ic"><Pencil /></span><span><strong>Make your move</strong><span className="t">Pick a reply or type your own. Hana answers what you actually said.</span></span></div>
                <div><span className="ic" style={{ fontWeight: 700 }}>Y</span><span><strong>Two meters steer the ending</strong><span className="t">Every move shifts one of them.</span>
                  <span style={{ display: "flex", gap: 8, marginTop: 8 }}><span className="chip conn">Connection</span><span className="chip tens">Tension</span></span></span></div>
              </div>
              <div className="gl" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 16px", borderRadius: 20, marginTop: 24 }}>
                <span><strong style={{ display: "flex", alignItems: "center", gap: 6 }}><Wave />Sound on</strong><span className="meta">Scenes will have music and room tone</span></span>
                <button type="button" role="switch" aria-checked={sound} aria-label="Sound" className="toggle" onClick={() => setSound(!sound)}><i /></button>
              </div>
              <button
                className="btn"
                type="button"
                style={{ marginTop: "auto" }}
                onClick={() => onDone({ ...profile, ageConfirmed: true, name: name.trim(), pronouns, sound, onboarded: true, createdAt: profile.createdAt || Date.now() })}
              >
                <Play size={16} />Start Act 1
              </button>
            </div>
          )}
        </main>
        <span className="rail" />
      </div>
    </div>
  );
}
