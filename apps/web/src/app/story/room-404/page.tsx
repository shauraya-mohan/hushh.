import type { Metadata } from "next";
import Link from "next/link";
import { CATALOG, StoryCover } from "@/components/catalog";
import { Footer, TopNav } from "@/components/TopNav";
import { Back, Bolt, Heart, Lock, Play, Share } from "@/components/icons";
import { SaveButton } from "./SaveButton";

export const metadata: Metadata = { title: "Room 404 | hushh." };

const ACTS = [
  { n: 1, title: "Gate 12 and the lie", when: "Friday night, 5 scenes", text: "The lounge bar, a whiteout, and a front desk that only has a room for couples.", open: true },
  { n: 2, title: "Ground rules and the morning after", when: "Late Friday to Saturday morning, 6 scenes", text: "Rules for the one bed, a stuck latch, and how quickly they get tested." },
  { n: 3, title: "Playing the couple", when: "Saturday afternoon to night, 7 scenes", text: "Out of the room: the concierge, the rooftop pool, the fireside, the bar." },
  { n: 4, title: "Flights reopen", when: "Sunday morning, 4 scenes and the endings", text: "Boarding passes go live. Your last choices decide how the weekend ends." },
];

export default function StoryPage() {
  return (
    <div className="page-bg">
      <div className="page">
        <TopNav current="explore" />
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--peach)", fontWeight: 700, fontSize: 14, marginTop: -18 }}><Back size={16} />All stories</Link>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 40, alignItems: "center", marginTop: -20 }}>
          <div style={{ position: "relative", aspectRatio: "9 / 13", maxWidth: 360, width: "100%", borderRadius: 200, overflow: "hidden", border: "2px solid rgba(255,245,242,.2)", boxShadow: "0 40px 100px rgba(8,5,16,.5)", justifySelf: "center" }}>
            <img className="pic" src="/brand/scene-hana.jpg" alt="Hana leans in close, one hand on your sleeve" style={{ objectPosition: "50% 0%" }} />
            <span className="btn2" style={{ position: "absolute", left: "50%", bottom: 28, transform: "translateX(-50%)", height: 44, fontSize: 15, background: "rgba(255,245,242,.92)", color: "var(--plum)", whiteSpace: "nowrap" }} aria-disabled="true">
              <Play size={14} />Trailer soon
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, gridColumn: "span 2", minWidth: 0 }}>
            <span className="chip" style={{ alignSelf: "flex-start" }}>New this week</span>
            <h1 style={{ fontSize: "clamp(64px, 9vw, 120px)", fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.02em" }}>Room 404</h1>
            <p style={{ margin: 0, fontSize: 18, lineHeight: "27px", maxWidth: 620 }}>
              A whiteout cancels every flight out of Gate 12. A stranger at the lounge bar steals your stool, your pretzel, and then your arm: &ldquo;tell them we&apos;re together&rdquo;. The front desk believes you. Now there&apos;s one room, one bed, and a whole weekend to keep the story straight.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Fake dating", "One bed", "Snowed in", "Strangers", "Slow burn"].map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <div className="card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 16, padding: "16px 22px", borderRadius: 24, maxWidth: 620 }}>
              {[["Length", "4 acts, 22 scenes"], ["One playthrough", "About 35 min"], ["Endings", "6 to find"], ["Tone", "Flirty, PG-13"]].map(([k, v]) => (
                <div key={k}><div className="meta">{k}</div><strong className="d" style={{ fontSize: 17 }}>{v}</strong></div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link className="btn lift" href="/play/room-404"><Play />Play Act 1</Link>
              <SaveButton />
              <button className="btn2" type="button"><Share />Share</button>
            </div>
          </div>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2 style={{ fontSize: 26 }}>Who you meet</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: 16 }}>
            {[
              { img: "/brand/portrait-hana-airport.jpg", name: "Hana, 23", role: "Field recordist, flying solo", text: "Effortlessly cool, quick with a cover story, and records the sound of every room she sleeps in. Two huge suitcases for a \u201cquick gig\u201d.", tags: ["Teases first", "Improviser", "Hates goodbyes"] },
              { img: "/brand/portrait-odile.jpg", name: "Odile, 44", role: "Night concierge, the mountain hotel", text: "Gave you the last king suite. Writes everything down, and has decided you two are adorable. Or lying.", tags: ["Watchful", "Nosy"] },
            ].map((c) => (
              <div key={c.name} className="card" style={{ padding: 16, display: "flex", gap: 16 }}>
                <div className="cover" style={{ width: 110, minHeight: 150, borderRadius: 20, flexShrink: 0 }}><img className="pic" src={c.img} alt="" style={{ objectPosition: "50% 12%" }} /></div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <strong className="d" style={{ fontSize: 20 }}>{c.name}</strong>
                  <span className="meta">{c.role}</span>
                  <span style={{ fontSize: 14, lineHeight: "20px" }}>{c.text}</span>
                  <span style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>{c.tags.map((t) => <span key={t} className="chip" style={{ height: 26, fontSize: 12 }}>{t}</span>)}</span>
                </div>
              </div>
            ))}
            <div className="card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              <strong className="d" style={{ fontSize: 20 }}>You</strong>
              <span style={{ fontSize: 14, lineHeight: "20px" }}>Stranded at Gate 12 with a cancelled flight and nowhere to sleep. Who you are for the weekend is up to you.</span>
              <Link href="/library" style={{ color: "var(--peach)", fontWeight: 700, fontSize: 14, marginTop: "auto" }}>Set your name</Link>
            </div>
          </div>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: 24 }}>
          <section className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 6 }}>
            <h2 style={{ fontSize: 24, marginBottom: 10 }}>The weekend</h2>
            {ACTS.map((a) => (
              <div key={a.n} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderTop: a.n > 1 ? "1px solid rgba(255,245,242,.1)" : undefined }}>
                <span className="d" style={{ width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: a.open ? "var(--afterglow)" : "rgba(255,245,242,.1)", color: a.open ? "var(--plum)" : "var(--frost)" }}>{a.n}</span>
                <span style={{ flex: 1 }}>
                  <strong className="d" style={{ fontSize: 17, display: "block" }}>{a.title.charAt(0).toUpperCase() + a.title.slice(1)}</strong>
                  <span className="meta" style={{ display: "block" }}>{a.when}</span>
                  <span style={{ fontSize: 14, lineHeight: "20px" }}>{a.text}</span>
                </span>
                {a.open ? (
                  <Link className="btn" href="/play/room-404" style={{ height: 40, fontSize: 15, padding: "0 18px" }}>Play</Link>
                ) : (
                  <span className="chip" style={{ height: 30, fontSize: 12 }}><Lock size={12} />Coming soon</span>
                )}
              </div>
            ))}
          </section>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <section className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
              <h2 style={{ fontSize: 24 }}>How you play it</h2>
              <span style={{ fontSize: 14 }}><b>Banter.</b> Grounded, funny, real talk.</span>
              <span style={{ fontSize: 14 }}><b>Sweet.</b> Warmth, noticing the small things. Builds Connection.</span>
              <span style={{ fontSize: 14 }}><b>Bold.</b> Leaning into the fake-couple act. Builds Tension.</span>
              <span className="meta" style={{ fontSize: 14 }}>Or skip the options and type your own move. Hana reacts to what you wrote.</span>
              <span style={{ display: "flex", gap: 8 }}><span className="chip conn"><Heart />Connection</span><span className="chip tens"><Bolt />Tension</span></span>
            </section>
            <section className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><h2 style={{ fontSize: 24 }}>Endings</h2><span className="meta">0 of 6 found</span></div>
              <div className="endings-row">
                {[["Sweet", "2 endings"], ["Bold", "1 ending"], ["Cliffhanger", "3 endings"]].map(([b, n]) => (
                  <div key={b} className="ending-slot" style={{ height: 70 }}><Lock />{b}<span className="meta" style={{ fontSize: 11 }}>{n}</span></div>
                ))}
              </div>
              <span className="meta">Where Connection and Tension stand at Sunday checkout decides which one you get.</span>
            </section>
          </div>
        </div>

        <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2 style={{ fontSize: 26 }}>More like Room 404</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 16 }}>
            {CATALOG.slice(1).map((s) => <StoryCover key={s.id} s={s} />)}
          </div>
        </section>
        <Footer />
      </div>
    </div>
  );
}
