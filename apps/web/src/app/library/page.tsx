"use client";

import Link from "next/link";
import { useState } from "react";
import { ContinueCard } from "@/components/browse";
import { CATALOG, StoryCover } from "@/components/catalog";
import { Footer, TopNav } from "@/components/TopNav";
import { Bookmark, Lock } from "@/components/icons";
import { type Pronouns, useProfile, useProgress, useSave } from "@/lib/storage";
import { useCloudStatus } from "@/lib/cloud-status";

export default function Library() {
  const [profile, setProfile] = useProfile();
  const [progress] = useProgress();
  const [save] = useSave();
  const cloud = useCloudStatus();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const inProgress = save && !save.finished && save.path.length > 1 ? 1 : 0;
  const acts = progress.completions.length;
  const saved = CATALOG.filter((s) => progress.saved.includes(s.id));
  const initial = (profile.name || "You").charAt(0).toUpperCase();

  return (
    <div className="page-bg">
      <div className="page">
        <TopNav current="library" />
        <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
          <div>
            <h1 style={{ fontSize: "clamp(56px, 7vw, 92px)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.02em" }}>Your library</h1>
            <p style={{ margin: "10px 0 0", fontSize: 16 }}>
              {inProgress} {inProgress === 1 ? "story" : "stories"} on the go, {acts} {acts === 1 ? "act" : "acts"} finished, {saved.length} saved for later.
            </p>
          </div>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: 24, alignItems: "start" }}>
          <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ fontSize: 24 }}>Pick up where you left off</h2>
            <div className="card" style={{ padding: 20 }}><ContinueCard compact /></div>
          </section>

          <section className="card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 14 }}>
              <span className="avatar" style={{ width: 52, height: 52, fontSize: 22 }}>{initial}</span>
              <span><strong className="d" style={{ fontSize: 19, display: "block" }}>{profile.name || "Guest"}</strong><span className="meta">{cloud === "synced" ? "Progress backed up to your guest profile" : "Progress saved on this device"}</span></span>
            </div>
            <Row label="Name used in stories" value={profile.name || "Not set"}>
              {editing ? (
                <form style={{ display: "flex", gap: 6 }} onSubmit={(e) => { e.preventDefault(); if (name.trim()) setProfile({ ...profile, name: name.trim().slice(0, 24) }); setEditing(false); }}>
                  <input aria-label="Name used in stories" value={name} onChange={(e) => setName(e.target.value)} autoFocus maxLength={24} style={{ width: 120, height: 32, borderRadius: 10, border: "1px solid rgba(255,245,242,.3)", background: "rgba(255,245,242,.08)", color: "var(--frost)", padding: "0 10px", fontWeight: 700 }} />
                  <button type="submit" className="link-btn" style={{ padding: 4 }}>Save</button>
                </form>
              ) : (
                <button type="button" className="link-btn" onClick={() => { setName(profile.name); setEditing(true); }}>Edit</button>
              )}
            </Row>
            <Row label="Stories refer to you as" value={profile.pronouns[0].toUpperCase() + profile.pronouns.slice(1)}>
              <select aria-label="Stories refer to you as" value={profile.pronouns} onChange={(e) => setProfile({ ...profile, pronouns: e.target.value as Pronouns })} style={{ background: "transparent", color: "var(--peach)", border: 0, fontWeight: 700, fontFamily: "var(--font-display)", fontSize: 15 }}>
                <option value="she">She</option><option value="he">He</option><option value="they">They</option>
              </select>
            </Row>
            <Row label="Sound in scenes" value={profile.sound ? "On" : "Off"}>
              <button type="button" role="switch" aria-checked={profile.sound} aria-label="Sound in scenes" className="toggle" onClick={() => setProfile({ ...profile, sound: !profile.sound })}><i /></button>
            </Row>
            <Row label="Account" value="Accounts are coming soon" last />
          </section>
        </div>

        <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><h2 style={{ fontSize: 24 }}>Endings</h2><span className="meta">0 of 6 found</span></div>
          <div className="card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 12, maxWidth: 460 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span className="cover" style={{ width: 40, height: 48, borderRadius: 12 }}><img className="pic" src="/brand/scene-hana.jpg" alt="" /></span>
              <span><strong className="d" style={{ fontSize: 17, display: "block" }}>Room 404</strong><span className="meta">{acts ? [1, 2, 3].map((n) => [n, progress.completions.filter((c) => c.act === n).length] as const).filter(([, c]) => c).map(([n, c]) => `Act ${n} finished ${c === 1 ? "once" : `${c} times`}`).join(", ") : save ? "In progress" : "Not started"}</span></span>
            </div>
            <div className="endings-row">{["Sweet", "Bold", "Cliffhanger"].map((b) => <div key={b} className="ending-slot"><Lock />{b}</div>)}</div>
            <span className="meta">Endings unlock in Act 4.</span>
          </div>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2 style={{ fontSize: 24 }}>Saved for later</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 16 }}>
            {saved.map((s) => <StoryCover key={s.id} s={s} />)}
            <Link href="/" style={{ minHeight: 260, borderRadius: 24, border: "1.5px dashed rgba(255,245,242,.28)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, textAlign: "center", padding: 20 }}>
              <Bookmark />
              <strong className="d" style={{ fontSize: 17 }}>Find another story</strong>
              <span className="meta">Tap Save on any story page and it lands here.</span>
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    </div>
  );
}

function Row({ label, value, children, last }: { label: string; value: string; children?: React.ReactNode; last?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 0", borderTop: "1px solid rgba(255,245,242,.1)", borderBottom: last ? undefined : undefined }}>
      <span><span className="meta" style={{ display: "block" }}>{label}</span><strong style={{ fontSize: 15 }}>{value}</strong></span>
      {children}
    </div>
  );
}
