import Link from "next/link";
import { ContinueCard } from "@/components/browse";
import { CATALOG, StoryCover } from "@/components/catalog";
import { Footer, TopNav } from "@/components/TopNav";
import { Play } from "@/components/icons";

const TAGS = ["All", "Fake dating", "One bed", "Enemies to lovers", "Slow burn", "Rivals", "Second chance", "Cozy"];

export default function Explore() {
  return (
    <div className="page-bg">
      <div className="page">
        <TopNav current="explore" />
        <section style={{ marginTop: -18, height: "clamp(420px, 36vw, 520px)", borderRadius: 40, position: "relative", overflow: "hidden", background: "var(--plum)", boxShadow: "0 40px 100px rgba(8,5,16,.5)" }}>
          <img className="pic" src="/brand/hero-lounge.jpg" alt="Hana at the airport lounge bar, turning with a half smile while snow grounds every flight" style={{ objectPosition: "50% 38%" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(23,16,41,.92) 0%, rgba(23,16,41,.62) 36%, rgba(23,16,41,0) 64%), linear-gradient(180deg, rgba(23,16,41,0) 60%, rgba(23,16,41,.6) 100%)" }} />
          <div style={{ position: "absolute", left: "clamp(24px, 4.4vw, 64px)", top: 0, bottom: 0, width: "min(700px, 84%)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 16 }}>
            <h1 style={{ fontSize: "clamp(52px, 7vw, 104px)", fontWeight: 700, lineHeight: 0.94, letterSpacing: "-0.02em" }}>Stories that<br />flirt back.</h1>
            <p className="d g" style={{ margin: 0, fontSize: "clamp(20px, 2.3vw, 32px)", lineHeight: 1.2 }}>Get snowed in with a stranger in Room 404.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 10 }}>
              <Link className="btn lift" href="/play/room-404" style={{ height: 62, padding: "0 30px 0 24px", fontSize: 20 }}><Play />Play Room 404</Link>
              <Link className="btn2" href="/story/room-404" style={{ height: 62, fontSize: 19, background: "rgba(23,16,41,.45)", backdropFilter: "blur(20px)" }}>Story details</Link>
            </div>
          </div>
          <div style={{ position: "absolute", right: 24, bottom: 24, display: "flex", alignItems: "center", gap: 12, padding: "10px 20px 10px 10px", borderRadius: 999, background: "rgba(23,16,41,.55)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,245,242,.16)" }}>
            <img src="/brand/scene-hana.jpg" alt="" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", objectPosition: "50% 12%" }} />
            <span style={{ display: "flex", flexDirection: "column" }}>
              <strong className="d" style={{ fontSize: 16 }}>Hana, 23</strong>
              <span className="meta">Field recordist, flying solo</span>
            </span>
          </div>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))", gap: 24 }}>
          <section className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ fontSize: 24 }}>Continue playing</h2>
            <ContinueCard />
          </section>
          <section className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 style={{ fontSize: 24 }}>Trending this week</h2>
            {CATALOG.slice(0, 4).map((s, i) => (
              <Link key={s.id} href={s.href ?? "#"} style={{ display: "flex", alignItems: "center", gap: 16, padding: "6px 8px", borderRadius: 20 }}>
                <span className="d g" style={{ fontSize: 30, width: 24 }}>{i + 1}</span>
                <span className={`cover ${s.blob ? `blob-${s.blob}` : ""}`} style={{ width: 48, height: 60, borderRadius: 14, flexShrink: 0 }}>{s.cover && <img className="pic" src={s.cover} alt="" style={{ objectPosition: s.focus }} />}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <strong className="d" style={{ fontSize: 16, display: "block" }}>{s.title}</strong>
                  <span className="meta">{s.meta.split(".")[0]}</span>
                </span>
                {s.badge === "New" ? <span className="chip" style={{ background: "var(--frost)", color: "var(--plum)", height: 28 }}>New</span> : <span className="meta">{s.meta.split(". ")[1]}</span>}
              </Link>
            ))}
          </section>
        </div>

        <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <h2 style={{ fontSize: 26 }}>All stories</h2>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {TAGS.map((t, i) => (
              <span key={t} className="chip" style={i === 0 ? { background: "var(--frost)", color: "var(--plum)" } : undefined}>{t}</span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 16 }}>
            {CATALOG.map((s) => <StoryCover key={s.id} s={s} />)}
          </div>
        </section>

        <section className="card" style={{ padding: "28px 32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24, alignItems: "center" }}>
          <h2 style={{ fontSize: 30, lineHeight: "34px" }}>You&apos;re in the scene, not watching it.</h2>
          {[
            ["Watch the beat", "Every scene is a short run of moments with a line or two of dialogue."],
            ["Make your move", "Tap a reply or type your own. They answer what you actually said."],
            ["Own the ending", "Connection and Tension shift with every move and decide how it ends."],
          ].map(([h, t], i) => (
            <div key={h} style={{ display: "flex", gap: 14 }}>
              <span className="d g" style={{ fontSize: 40, lineHeight: 1 }}>{i + 1}</span>
              <span><strong className="d" style={{ fontSize: 17, display: "block" }}>{h}</strong><span className="meta" style={{ fontSize: 14 }}>{t}</span></span>
            </div>
          ))}
        </section>

        <section id="create" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2 style={{ fontSize: 26 }}>Coming soon</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[
              ["The Plus-One", "A wedding weekend, an ex at table nine, and a date you met in the lift.", "a"],
              ["After Hours at the Bookshop", "Locked in overnight with the owner who thinks you dog-ear pages.", "b"],
            ].map(([t, d, b]) => (
              <div key={t} className="card" style={{ padding: 18, display: "flex", gap: 16 }}>
                <div className={`cover blob-${b}`} style={{ width: 90, height: 110, borderRadius: 18, flexShrink: 0 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <strong className="d" style={{ fontSize: 19 }}>{t}</strong>
                  <span className="meta">{d}</span>
                  <button className="btn2" type="button" style={{ height: 36, fontSize: 14, alignSelf: "flex-start", padding: "0 14px" }}>Remind me</button>
                </div>
              </div>
            ))}
            <div style={{ borderRadius: 32, padding: 22, background: "var(--afterglow)", color: "var(--plum)", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 6 }}>
              <span className="chip" style={{ background: "var(--plum)", color: "var(--frost)", height: 24, alignSelf: "flex-start", fontSize: 11 }}>Later</span>
              <strong className="d" style={{ fontSize: 24 }}>Write your own</strong>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Describe a meet-cute and Hushh turns it into a playable story with the same player.</span>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </div>
  );
}
