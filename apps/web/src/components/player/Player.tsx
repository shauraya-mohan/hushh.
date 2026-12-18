"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ACT_END_TITLES,
  advance,
  beatLines,
  choose,
  findChoice,
  getBeat,
  getScene,
  meter,
  newGame,
  rewindMove,
  sceneProgress,
  story,
} from "@/story/engine";
import type { Choice, ChoiceKey, Line, PlayState, Tone } from "@/story/types";
import { classifyTyped, cleanTyped } from "@/lib/classify";
import { type Profile, useProgress } from "@/lib/storage";
import { Back, Bolt, Book, Check, Close, Expand, Heart, Lock, Pencil, Rewind, Send, Sound } from "../icons";

const TONE_LABEL: Record<ChoiceKey, string> = { banter: "Banter", sweet: "Sweet", bold: "Bold", ally: "Ally", cocky: "Cocky" };

interface Pop {
  id: number;
  kind: "conn" | "tens" | "flag";
  text: string;
}

interface Pending {
  typed: string;
}

function signed(n: number) {
  const v = meter(Math.abs(n));
  return `${n < 0 ? "−" : "+"}${v}`;
}

export function Player({
  game,
  setGame,
  profile,
  setProfile,
}: {
  game: PlayState;
  setGame: (g: PlayState) => void;
  profile: Profile;
  setProfile: (p: Profile) => void;
}) {
  const [, setProgress] = useProgress();
  const beat = getBeat(game.beatId);
  const scene = getScene(beat.scene);
  const lines = beatLines(game, beat);
  const [pending, setPending] = useState<Pending | null>(null);
  const [draft, setDraft] = useState("");
  const [pops, setPops] = useState<Pop[]>([]);
  const [showLog, setShowLog] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [readAs, setReadAs] = useState<{ beatId: string; key: ChoiceKey; source: "ai" | "script" } | null>(null);
  const popId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prog = sceneProgress(game);

  // Preload the images the player can reach next.
  useEffect(() => {
    const ids = beat.choicePoint ? scene.choices.map((c) => c.next) : beat.next ? [beat.next] : [];
    for (const id of ids) {
      const img = new Image();
      img.src = getBeat(id).image;
    }
  }, [beat, scene]);

  // "Keep your spot?" appears once, after Scene 3.
  useEffect(() => {
    if (beat.scene >= 4 && !profile.savePromptSeen) setShowSave(true);
  }, [beat.scene, profile.savePromptSeen]);

  useEffect(() => {
    if (!game.finished) return;
    const final = game.choices[5]?.key;
    if (!final) return;
    setProgress((p) => {
      if (p.completions.some((c) => c.at === game.updatedAt)) return p;
      return {
        ...p,
        completions: [
          ...p.completions,
          { act: 1, finalChoice: final, stats: game.stats, lies_caught: game.flags.lies_caught, odile_ally: game.flags.odile_ally, at: game.updatedAt },
        ],
      };
    });
  }, [game.finished, game.choices, game.stats, game.flags, game.updatedAt, setProgress]);

  const showPops = useCallback((before: PlayState, after: PlayState) => {
    const next: Pop[] = [];
    const dc = after.stats.connection - before.stats.connection;
    const dt = after.stats.tension - before.stats.tension;
    if (dc) next.push({ id: ++popId.current, kind: "conn", text: `${signed(dc)} Connection` });
    if (dt) next.push({ id: ++popId.current, kind: "tens", text: `${signed(dt)} Tension` });
    if (!before.flags.odile_ally && after.flags.odile_ally) next.push({ id: ++popId.current, kind: "flag", text: "Odile likes you" });
    if (after.flags.lies_caught > before.flags.lies_caught) next.push({ id: ++popId.current, kind: "flag", text: `Lie caught ${after.flags.lies_caught}/3` });
    setPops(next);
    window.setTimeout(() => setPops((cur) => cur.filter((p) => !next.includes(p))), 2600);
  }, []);

  const pick = useCallback(
    (key: ChoiceKey, opts?: Parameters<typeof choose>[2]) => {
      const after = choose(game, key, opts);
      showPops(game, after);
      setGame(after);
    },
    [game, setGame, showPops],
  );

  const next = useCallback(() => {
    if (beat.choicePoint || pending || showLog || showSave) return;
    setGame(advance(game));
  }, [beat.choicePoint, pending, showLog, showSave, game, setGame]);

  const recentLines = useMemo(() => {
    const out: { speaker: string; text: string }[] = [];
    for (const id of game.path.slice(-10)) {
      for (const l of beatLines(game, getBeat(id))) out.push({ speaker: l.kind === "narration" ? "Narration" : l.speaker ?? "Narration", text: l.text });
    }
    return out.slice(-8);
  }, [game]);

  const submitTyped = useCallback(
    async (raw: string) => {
      const typed = cleanTyped(raw);
      if (!typed || pending || !beat.choicePoint) return;
      setPending({ typed });
      setDraft("");
      const allowed = scene.choices.map((c) => c.key);
      let key: ChoiceKey = classifyTyped(typed, allowed);
      let reply: string | null = null;
      let source: "ai" | "script" = "script";
      try {
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 20_000);
        const res = await fetch("/api/hana", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ scene: scene.n, typed, playerName: profile.name, pronouns: profile.pronouns, recent: recentLines }),
          signal: ctrl.signal,
        });
        window.clearTimeout(timer);
        if (res.ok) {
          const data = (await res.json()) as { branch?: ChoiceKey; reply?: string | null; source?: "ai" | "script" };
          if (data.branch && allowed.includes(data.branch)) key = data.branch;
          if (data.reply) {
            reply = data.reply;
            source = data.source ?? "ai";
          }
        }
      } catch {
        /* offline: keep the local guess and the scripted reply */
      }
      const choice = findChoice(scene.n, key);
      const replyLines: Line[] | undefined = reply ? [{ kind: "dialogue", speaker: "Hana", text: reply }] : undefined;
      setReadAs({ beatId: choice.next, key, source });
      setPending(null);
      pick(key, { typed, replyLines, source });
    },
    [pending, beat.choicePoint, scene, profile.name, profile.pronouns, recentLines, pick],
  );

  // Keyboard: 1-4 pick, Space / right arrow next beat, Enter sends a typed move.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const inInput = (e.target as HTMLElement)?.tagName === "INPUT";
      if (e.key === "Escape") {
        setShowLog(false);
        return;
      }
      if (inInput || showLog || showSave || game.finished) return;
      if (beat.choicePoint && !pending) {
        const n = Number(e.key);
        const c = scene.choices[n - 1];
        if (c) {
          e.preventDefault();
          pick(c.key);
        }
        return;
      }
      if (e.key === " " || e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [beat.choicePoint, pending, scene.choices, pick, next, showLog, showSave, game.finished]);

  const canRewind = game.rewind.length > 0 && !pending;
  const doRewind = () => {
    if (!canRewind) return;
    setPops([]);
    setReadAs(null);
    setGame(rewindMove(game));
  };
  const fullScreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  };
  const restart = () => {
    setReadAs(null);
    setGame(newGame());
  };

  const choicePoint = Boolean(beat.choicePoint) && !game.finished;
  const shownReadAs = readAs && readAs.beatId === beat.id ? readAs : null;

  return (
    <div className="player-bg">
      <div className="shell">
        <aside className="rail rail-left" aria-label="Act progress">
          <Link href="/story/room-404" className="gl-strong rail-btn" style={{ alignSelf: "flex-start", height: 44, paddingLeft: 10 }}>
            <Back />Room 404
          </Link>
          <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
              <span style={{ fontSize: 14, fontWeight: 700, color: "var(--mist)" }}>{story.actSubtitle}</span>
              <h1 className="d" style={{ margin: "6px 0 0", fontSize: 42, fontWeight: 700, lineHeight: "44px", letterSpacing: "-0.02em", textWrap: "balance" }}>{capitalize(story.actTitle)}</h1>
            </div>
            <ol className="scene-list">
              {story.scenes.map((s) => {
                const state = s.n < beat.scene || (s.n === beat.scene && game.finished) ? "done" : s.n === beat.scene ? "now" : "";
                return (
                  <li key={s.id} className={state} aria-current={state === "now" ? "step" : undefined}>
                    <span className="dot">{state === "done" && <Check />}</span>
                    {s.n <= beat.scene ? s.title : `Scene ${s.n}`}
                  </li>
                );
              })}
            </ol>
            <Meters game={game} />
          </div>
          <Link href="/" className="wordmark" style={{ fontSize: 30 }} aria-label="hushh, home">hushh<span>.</span></Link>
        </aside>

        <main
          className={`capsule${!choicePoint && !game.finished ? " tappable" : ""}`}
          onClick={next}
          data-beat={beat.id}
          data-video-slot={beat.video?.slot}
          aria-label={`${scene.location}. Scene ${scene.n} of ${story.scenes.length}.`}
        >
          <BeatVisual key={beat.id} src={beat.image} video={beat.video?.src ?? null} alt={beat.face ?? scene.title} />
          <div className="shade-top" aria-hidden="true" />
          <div className={`shade-bottom${choicePoint ? " deep" : ""}`} aria-hidden="true" />

          <div className="progress" role="img" aria-label={`Scene ${prog.scene} of ${story.scenes.length}`}>
            {story.scenes.map((s) => (
              <div key={s.id}>
                <span style={{ width: s.n < prog.scene || game.finished ? "100%" : s.n === prog.scene ? `${Math.round((prog.done / prog.total) * 100)}%` : "0%" }} />
              </div>
            ))}
          </div>

          <div className="p-header">
            <Link href="/story/room-404" aria-label="Leave the scene" className="gl-strong round mobile-only" style={{ justifySelf: "start" }} onClick={(e) => e.stopPropagation()}>
              <Back />
            </Link>
            <div className="p-title" style={{ gridColumn: 2 }}>
              <span className="d">{scene.location}</span>
              <small>{scene.time}, scene {scene.n} of {story.scenes.length}</small>
            </div>
            <div className="gl-strong stat-chip mobile-only" role="img" aria-label={`Connection ${meter(game.stats.connection)} of 10, Tension ${meter(game.stats.tension)} of 10`} style={{ gridColumn: 3 }}>
              <span><Heart size={13} /><span className="mini-bar"><span style={{ width: `${game.stats.connection}%`, background: "var(--peach)" }} /></span>{meter(game.stats.connection)}</span>
              <span><Bolt size={13} /><span className="mini-bar"><span style={{ width: `${game.stats.tension}%`, background: "var(--lilac)" }} /></span>{meter(game.stats.tension)}</span>
            </div>
          </div>

          <div className="pops" aria-live="polite">
            {pops.map((p) => (
              <span key={p.id} className={`pop ${p.kind}`}>{p.kind === "conn" ? <Heart size={12} fill="#2A2140" /> : p.kind === "tens" ? <Bolt size={12} fill="#2A2140" /> : null}{p.text}</span>
            ))}
          </div>

          {!game.finished && (
            <div className="p-bottom">
              <div className="lines" aria-live="polite" key={beat.id}>
                {lines.map((l, i) => (
                  <LineView key={i} line={l} index={i} prev={lines[i - 1]} />
                ))}
                {shownReadAs && (
                  <span className={`read-as tone-${findChoice(scene.n, shownReadAs.key).tone} beat-line`} style={{ animationDelay: `${lines.length * 0.25}s` }} data-source={shownReadAs.source}>
                    <span className="tone" style={{ color: "var(--mist)" }}><i />Read as {TONE_LABEL[shownReadAs.key]}</span>
                  </span>
                )}
                {pending && (
                  <>
                    <div className="you beat-line">
                      <span className="label"><Pencil size={12} />You</span>
                      <p>{pending.typed}</p>
                    </div>
                    <div className="typing gl-strong beat-line" style={{ animationDelay: "0.2s" }} role="status">
                      Hana <span><b /><b /><b /></span>
                    </div>
                  </>
                )}
              </div>

              {choicePoint && !pending && (
                <>
                  <div className="choices" onClick={(e) => e.stopPropagation()}>
                    {scene.choices.map((c, i) => (
                      <ChoiceButton key={c.key} choice={c} index={i} onPick={() => pick(c.key)} />
                    ))}
                  </div>
                  <form
                    className="movebar gl-strong"
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={(e) => {
                      e.preventDefault();
                      void submitTyped(draft);
                    }}
                  >
                    <Pencil />
                    <input
                      ref={inputRef}
                      aria-label="Type your own move"
                      placeholder="Or type your own move..."
                      value={draft}
                      maxLength={240}
                      onChange={(e) => setDraft(e.target.value)}
                      enterKeyHint="send"
                    />
                    {draft.trim() ? (
                      <button className="send" type="submit" aria-label="Send your move"><Send /></button>
                    ) : (
                      <span className="kbd rail-only" aria-hidden="true">Enter</span>
                    )}
                  </form>
                </>
              )}

              {!choicePoint && !pending && (
                <span className="tap-hint" aria-hidden="true">{beat.actEnd ? "Tap to finish Act 1" : "Tap to continue"}</span>
              )}
            </div>
          )}

          {game.finished && <ActEnd game={game} onReplay={restart} onLog={() => setShowLog(true)} />}

          {showSave && !game.finished && (
            <SaveSheet
              game={game}
              onClose={() => {
                setShowSave(false);
                setProfile({ ...profile, savePromptSeen: true });
              }}
            />
          )}
          {showLog && <StoryLog game={game} onClose={() => setShowLog(false)} />}
        </main>

        <aside className="rail rail-right" aria-label="Player controls">
          <button className="gl-strong rail-btn" type="button" onClick={() => setProfile({ ...profile, sound: !profile.sound })} aria-pressed={profile.sound}>
            <Sound on={profile.sound} />{profile.sound ? "Sound on" : "Sound off"}
          </button>
          <button className="gl-strong rail-btn" type="button" onClick={doRewind} disabled={!canRewind}><Rewind />Rewind a move</button>
          <button className="gl-strong rail-btn" type="button" onClick={() => setShowLog(true)}><Book />The story so far</button>
          <button className="gl-strong rail-btn" type="button" onClick={fullScreen}><Expand />Full screen</button>
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10, fontSize: 14, fontWeight: 600, color: "var(--mist)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span className="kbd">1</span><span className="kbd">2</span><span className="kbd">3</span>{scene.choices.length > 3 && <span className="kbd">4</span>}pick a reply
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span className="kbd">Enter</span>send your own move</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span className="kbd">Space</span>next beat</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function Meters({ game }: { game: PlayState }) {
  return (
    <div className="gl-strong" style={{ display: "flex", flexDirection: "column", gap: 14, padding: "16px 18px", borderRadius: 26 }}>
      {(
        [
          ["Connection", game.stats.connection, "var(--peach)", <Heart key="h" />],
          ["Tension", game.stats.tension, "var(--lilac)", <Bolt key="b" />],
        ] as const
      ).map(([label, v, color, icon]) => (
        <div key={label} role="img" aria-label={`${label} ${meter(v)} of 10`} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700 }}>
            {icon}{label}<span style={{ marginLeft: "auto", fontVariantNumeric: "tabular-nums" }}>{meter(v)} / 10</span>
          </span>
          <span className="meter-bar"><span style={{ width: `${v}%`, background: color }} /></span>
        </div>
      ))}
      {(game.flags.odile_ally || game.flags.lies_caught > 0) && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {game.flags.odile_ally && <span className="chip" style={{ height: 26, fontSize: 12 }}>Odile is on your side</span>}
          {game.flags.lies_caught > 0 && <span className="chip" style={{ height: 26, fontSize: 12 }}>Lies caught {game.flags.lies_caught}/3</span>}
        </div>
      )}
    </div>
  );
}

function BeatVisual({ src, video, alt }: { src: string; video: string | null; alt: string }) {
  if (video) {
    return <video className="beat-img enter" src={video} poster={src} autoPlay muted loop playsInline aria-label={alt} />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="beat-img enter" src={src} alt={alt} draggable={false} />;
}

function LineView({ line, index, prev }: { line: Line; index: number; prev?: Line }) {
  const style = { animationDelay: `${index * 0.25}s` };
  if (line.kind === "narration") return <p className="narr beat-line" style={style}>{line.text}</p>;
  if (line.kind === "you") {
    return (
      <div className="you beat-line" style={style}>
        <span className="label">{line.typed && <Pencil size={12} />}You{line.direction && !line.typed ? <span style={{ color: "var(--mist)", fontWeight: 600 }}>· {TONE_LABEL[line.direction as ChoiceKey] ?? line.direction}</span> : null}</span>
        <p>{line.text}</p>
      </div>
    );
  }
  const sameSpeaker = prev?.kind === "dialogue" && prev.speaker === line.speaker;
  return (
    <div className="beat-line" style={style}>
      {(!sameSpeaker || line.direction) && (
        <div className="speaker-row">
          {!sameSpeaker && <span className={`speaker gl-strong ${line.speaker?.toLowerCase()}`}>{line.speaker === "Agent" ? "Desk agent" : line.speaker}</span>}
          {line.direction && <span className="direction">{line.direction}</span>}
        </div>
      )}
      <p className="say">{line.text}</p>
    </div>
  );
}

function ChoiceButton({ choice, index, onPick }: { choice: Choice; index: number; onPick: () => void }) {
  const tone: Tone = choice.tone;
  return (
    <button className="choice beat-line" type="button" onClick={onPick} style={{ animationDelay: `${0.2 + index * 0.06}s` }} data-choice={choice.key}>
      <span className="text">
        <span className="num rail-only" aria-hidden="true">{index + 1}</span>
        <span>{choice.quoted ? `"${choice.text}"` : choice.text}</span>
      </span>
      <span className={`tone tone-${tone}`}><i />{TONE_LABEL[choice.key]}</span>
    </button>
  );
}

function SaveSheet({ game, onClose }: { game: PlayState; onClose: () => void }) {
  return (
    <>
      <div className="scrim" onClick={(e) => { e.stopPropagation(); onClose(); }} />
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="save-title" onClick={(e) => e.stopPropagation()}>
        <span className="grabber" aria-hidden="true" />
        <h2 id="save-title">Keep your spot?</h2>
        <p>You&apos;re 3 scenes into Room 404. Your progress is saved on this device. Accounts that keep it on every device are coming soon.</p>
        <div style={{ display: "flex", gap: 8 }}>
          <span className="chip conn"><Heart />Connection {meter(game.stats.connection)}</span>
          <span className="chip tens"><Bolt />Tension {meter(game.stats.tension)}</span>
        </div>
        <button className="btn" type="button" disabled>Continue with email</button>
        <button className="btn2" type="button" disabled>Continue with Google</button>
        <button className="btn2" type="button" disabled>Continue with Apple</button>
        <button className="link-btn" type="button" onClick={onClose} autoFocus>Not now, keep playing</button>
      </div>
    </>
  );
}

function StoryLog({ game, onClose }: { game: PlayState; onClose: () => void }) {
  const items: { scene: number; lines: Line[]; id: string }[] = game.path.map((id) => ({ id, scene: getBeat(id).scene, lines: beatLines(game, getBeat(id)) }));
  let lastScene = 0;
  return (
    <>
      <div className="scrim" onClick={(e) => { e.stopPropagation(); onClose(); }} />
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="log-title" onClick={(e) => e.stopPropagation()} style={{ maxHeight: "82%" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 id="log-title" style={{ fontSize: 24 }}>The story so far</h2>
          <button className="gl-strong round" type="button" aria-label="Close" onClick={onClose}><Close /></button>
        </div>
        <div className="log">
          {items.map((it) => {
            const header = it.scene !== lastScene ? <h3 key={`h${it.id}`}>Scene {it.scene}: {getScene(it.scene).title}</h3> : null;
            lastScene = it.scene;
            return (
              <div key={it.id} className="log">
                {header}
                {it.lines.map((l, i) => (
                  <p key={i} className={l.kind === "narration" ? "n" : l.kind === "you" ? "y" : ""}>
                    {l.kind === "narration" ? l.text : `${l.speaker === "Agent" ? "Desk agent" : l.speaker}: ${l.text}`}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function ActEnd({ game, onReplay, onLog }: { game: PlayState; onReplay: () => void; onLog: () => void }) {
  const final = game.choices[5]?.key ?? "banter";
  const end = ACT_END_TITLES[final] ?? ACT_END_TITLES.banter;
  return (
    <div className="sheet" role="dialog" aria-labelledby="end-title" onClick={(e) => e.stopPropagation()} style={{ gap: 16, paddingTop: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="chip" style={{ background: "var(--afterglow)", color: "var(--plum)", fontFamily: "var(--font-display)" }}>Act 1 complete</span>
        <span className="meta" style={{ fontSize: 14 }}>Room 404, Act 1 of 4</span>
      </div>
      <div>
        <h2 id="end-title" style={{ fontSize: 38, lineHeight: "40px" }}>{end.title}</h2>
        <p style={{ marginTop: 8, fontSize: 17, color: "var(--frost)" }}>{end.line}</p>
      </div>
      <div className="gl-strong" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, padding: "14px 16px", borderRadius: 22 }}>
        {(
          [
            ["Connection", game.stats.connection, "var(--peach)", <Heart key="h" />],
            ["Tension", game.stats.tension, "var(--lilac)", <Bolt key="b" />],
          ] as const
        ).map(([label, v, color, icon]) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: 14 }}>{icon}{label}<span style={{ marginLeft: "auto" }}>{meter(v)} / 10</span></span>
            <span className="meter-bar"><span style={{ width: `${v}%`, background: color }} /></span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {story.scenes.map((s) => {
          const c = game.choices[s.n];
          return c ? <span key={s.n} className="chip" style={{ height: 28, fontSize: 12 }}>S{s.n}: {TONE_LABEL[c.key]}{c.typed ? " (typed)" : ""}</span> : null;
        })}
        {game.flags.odile_ally && <span className="chip conn" style={{ height: 28, fontSize: 12 }}>Odile is on your side</span>}
        {game.flags.lies_caught > 0 && <span className="chip tens" style={{ height: 28, fontSize: 12 }}>Lies caught {game.flags.lies_caught}/3</span>}
      </div>
      <div className="endings-row">
        {["Sweet", "Bold", "Cliffhanger"].map((b) => (
          <div key={b} className="ending-slot" style={{ height: 58 }}><Lock />{b}</div>
        ))}
      </div>
      <p style={{ fontSize: 13 }}>Six endings wait in Act 4. Act 2, Ground Rules and the Morning After, is coming soon.</p>
      <button className="btn" type="button" onClick={onReplay}>Replay Act 1</button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <button className="btn2" type="button" onClick={onLog} style={{ fontSize: 16 }}>The story so far</button>
        <Link className="btn2" href="/" style={{ fontSize: 16 }}>More stories</Link>
      </div>
    </div>
  );
}
