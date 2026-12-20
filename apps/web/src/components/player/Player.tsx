"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  actEndCard,
  actPosition,
  advance,
  beatChoices,
  beatLines,
  choose,
  continueToNextAct,
  getAct,
  getBeat,
  getScene,
  meter,
  meterValue,
  replayAct,
  rewindMove,
  sceneChoices,
  sceneProgress,
  story,
} from "@/story/engine";
import type { Choice, ChoiceKey, Line, PlayState } from "@/story/types";
import { classifyTyped, cleanTyped } from "@/lib/classify";
import { type Profile, useProgress } from "@/lib/storage";
import { useCloudStatus } from "@/lib/cloud-status";
import { resetStory } from "@/lib/reset";
import { Back, Bolt, Book, Check, Close, Expand, Heart, Lock, Pencil, Restart, Rewind, Send, Sound } from "../icons";

interface Pop {
  id: number;
  kind: "conn" | "tens" | "flag";
  text: string;
}

interface Pending {
  typed: string;
}

const signed = (n: number) => `${n < 0 ? "−" : "+"}${Math.abs(n)}`;

const FLAG_POPS: { test: (b: PlayState, a: PlayState) => boolean; text: (a: PlayState) => string }[] = [
  { test: (b, a) => !b.flags.odile_ally && a.flags.odile_ally, text: () => "Odile likes you" },
  { test: (b, a) => a.flags.lies_caught > b.flags.lies_caught, text: (a) => `Lie caught ${a.flags.lies_caught}/3` },
  { test: (b, a) => !b.flags.noticed_ticket_lie && a.flags.noticed_ticket_lie, text: () => "You noticed her lie" },
  { test: (b, a) => !b.flags.borrowed_shirt && a.flags.borrowed_shirt, text: () => "She has your shirt" },
  { test: (b, a) => !b.flags.fireside_confided && a.flags.fireside_confided, text: () => "She told you something true" },
  { test: (b, a) => !b.flags.ruben_hint && a.flags.ruben_hint, text: () => "Ruben dropped the act" },
  { test: (b, a) => !b.flags.blanket_shared && a.flags.blanket_shared, text: () => "You shared the blanket" },
];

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
  const pos = actPosition(scene.n);
  const act = pos.act;
  const lines = beatLines(game, beat);
  const offered = useMemo(() => beatChoices(beat), [beat]);
  const [pending, setPending] = useState<Pending | null>(null);
  const [draft, setDraft] = useState("");
  const [pops, setPops] = useState<Pop[]>([]);
  const [showLog, setShowLog] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [readAs, setReadAs] = useState<{ beatId: string; label: string; tone: string; source: "ai" | "script" } | null>(null);
  const popId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prog = sceneProgress(game);
  const atActCard = game.actBreak !== null;

  // Preload the images the player can reach next.
  useEffect(() => {
    const ids = offered.length ? offered.map((c) => c.next) : beat.next ? [beat.next] : [];
    for (const id of ids) {
      const img = new Image();
      img.src = getBeat(id).image;
    }
  }, [beat, offered]);

  // "Keep your spot?" appears once, after Scene 3.
  useEffect(() => {
    if (beat.scene >= 4 && !profile.savePromptSeen && !atActCard) setShowSave(true);
  }, [beat.scene, profile.savePromptSeen, atActCard]);

  useEffect(() => {
    if (game.actBreak === null) return;
    const card = getAct(game.actBreak);
    const last = card.scenes[card.scenes.length - 1];
    const final = sceneChoices(game, last).find((p) => !getScene(last).choices.find((c) => c.key === p.key)?.optional)?.key;
    if (!final) return;
    setProgress((p) => {
      if (p.completions.some((c) => c.at === game.updatedAt)) return p;
      return {
        ...p,
        completions: [...p.completions, { act: card.n, finalChoice: final, stats: game.stats, flags: game.flags, lies_caught: game.flags.lies_caught, odile_ally: game.flags.odile_ally, at: game.updatedAt }],
      };
    });
  }, [game, setProgress]);

  const showPops = useCallback((before: PlayState, after: PlayState) => {
    const next: Pop[] = [];
    const dc = after.stats.connection - before.stats.connection;
    const dt = after.stats.tension - before.stats.tension;
    if (dc) next.push({ id: ++popId.current, kind: "conn", text: `${signed(dc)} Connection` });
    if (dt) next.push({ id: ++popId.current, kind: "tens", text: `${signed(dt)} Tension` });
    for (const f of FLAG_POPS) if (f.test(before, after)) next.push({ id: ++popId.current, kind: "flag", text: f.text(after) });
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
    if (offered.length || pending || showLog || showSave || showReset || atActCard) return;
    setGame(advance(game));
  }, [offered.length, pending, showLog, showSave, showReset, atActCard, game, setGame]);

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
      if (!typed || pending || !offered.length) return;
      setPending({ typed });
      setDraft("");
      const allowed = offered.map((c) => c.key);
      let key: ChoiceKey = classifyTyped(typed, allowed);
      let reply: string | null = null;
      let source: "ai" | "script" = "script";
      try {
        const ctrl = new AbortController();
        const timer = window.setTimeout(() => ctrl.abort(), 20_000);
        const res = await fetch("/api/hana", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ beat: beat.id, typed, playerName: profile.name, pronouns: profile.pronouns, stats: game.stats, flags: game.flags, recent: recentLines }),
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
      const choice = offered.find((c) => c.key === key)!;
      const replyLines: Line[] | undefined = reply ? [{ kind: "dialogue", speaker: "Hana", text: reply }] : undefined;
      setReadAs({ beatId: choice.next, label: choice.label, tone: choice.tone, source });
      setPending(null);
      pick(key, { typed, replyLines, source });
    },
    [pending, offered, beat.id, profile.name, profile.pronouns, game.stats, game.flags, recentLines, pick],
  );

  // Keyboard: number keys pick, Space / right arrow next beat, Enter sends a typed move.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const inInput = (e.target as HTMLElement)?.tagName === "INPUT";
      if (e.key === "Escape") {
        setShowLog(false);
        setShowReset(false);
        return;
      }
      if (inInput || showLog || showSave || showReset || atActCard) return;
      if (offered.length && !pending) {
        const c = offered[Number(e.key) - 1];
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
  }, [offered, pending, pick, next, showLog, showSave, showReset, atActCard]);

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
    setShowReset(false);
    setShowLog(false);
    setShowSave(false);
    setPops([]);
    setReadAs(null);
    setDraft("");
    resetStory();
  };
  const askReset = () => {
    if (!pending) setShowReset(true);
  };

  const choicePoint = offered.length > 0 && !atActCard;
  const shownReadAs = readAs && readAs.beatId === beat.id ? readAs : null;
  const sceneState = (n: number) => (n < scene.n || (n === scene.n && atActCard) ? "done" : n === scene.n ? "now" : "");

  return (
    <div className="player-bg">
      <div className="shell">
        <aside className="rail rail-left" aria-label="Act progress">
          <Link href="/story/room-404" className="gl-strong rail-btn" style={{ alignSelf: "flex-start", height: 44, paddingLeft: 10 }}>
            <Back />Room 404
          </Link>
          <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
              <span style={{ fontSize: 14, fontWeight: 700, color: "var(--mist)" }}>{act.subtitle}</span>
              <h1 className="d" style={{ margin: "6px 0 0", fontSize: 42, fontWeight: 700, lineHeight: "44px", letterSpacing: "-0.02em", textWrap: "balance" }}>{capitalize(act.title)}</h1>
            </div>
            <ol className="scene-list">
              {act.scenes.map((n) => {
                const s = getScene(n);
                const state = sceneState(n);
                return (
                  <li key={s.id} className={state} aria-current={state === "now" ? "step" : undefined}>
                    <span className="dot">{state === "done" && <Check />}</span>
                    {n <= scene.n ? s.title : `Scene ${s.label}`}
                  </li>
                );
              })}
            </ol>
            <Meters game={game} />
          </div>
          <Link href="/" className="wordmark" style={{ fontSize: 30 }} aria-label="hushh, home">hushh<span>.</span></Link>
        </aside>

        <main
          className={`capsule${!choicePoint && !atActCard ? " tappable" : ""}`}
          onClick={next}
          data-beat={beat.id}
          data-act={act.n}
          data-video-slot={beat.video?.slot}
          aria-label={`${scene.location}. Act ${act.n}, scene ${pos.index} of ${pos.count}.`}
        >
          <BeatVisual
            key={beat.id}
            src={beat.image}
            video={beat.video?.src ?? null}
            once={Boolean(beat.video?.once)}
            sound={profile.sound}
            alt={beat.face ?? scene.title}
            onEnded={next}
          />
          <div className="shade-top" aria-hidden="true" />
          <div className={`shade-bottom${choicePoint ? " deep" : ""}`} aria-hidden="true" />

          <div className="progress" role="img" aria-label={`Act ${act.n}, scene ${pos.index} of ${pos.count}`}>
            {act.scenes.map((n) => (
              <div key={n}>
                <span style={{ width: n < prog.scene || atActCard ? "100%" : n === prog.scene ? `${Math.round((prog.done / prog.total) * 100)}%` : "0%" }} />
              </div>
            ))}
          </div>

          <div className="p-header">
            <Link href="/story/room-404" aria-label="Leave the scene" className="gl-strong round mobile-only" style={{ justifySelf: "start" }} onClick={(e) => e.stopPropagation()}>
              <Back />
            </Link>
            <div className="p-title" style={{ gridColumn: 2 }}>
              <span className="d">{scene.location}</span>
              <small>Act {act.n} · scene {pos.index} of {pos.count}</small>
            </div>
            <div className="gl-strong stat-chip mobile-only" role="img" aria-label={`Connection ${meter(game.stats.connection)} of 10, Tension ${meter(game.stats.tension)} of 10`} style={{ gridColumn: 3 }}>
              <span data-meter="connection"><Heart size={13} /><span className="mini-bar"><span style={{ width: `${meterValue(game.stats.connection) * 10}%`, background: "var(--peach)" }} /></span>{meter(game.stats.connection)}</span>
              <span data-meter="tension"><Bolt size={13} /><span className="mini-bar"><span style={{ width: `${meterValue(game.stats.tension) * 10}%`, background: "var(--lilac)" }} /></span>{meter(game.stats.tension)}</span>
            </div>
          </div>

          <button
            className="gl-strong round mobile-only reset-fab"
            type="button"
            aria-label="Reset story"
            title="Reset story"
            disabled={Boolean(pending)}
            onClick={(e) => {
              e.stopPropagation();
              askReset();
            }}
          >
            <Restart size={18} />
          </button>

          <div className="pops" aria-live="polite">
            {pops.map((p) => (
              <span key={p.id} className={`pop ${p.kind}`}>{p.kind === "conn" ? <Heart size={12} fill="#2A2140" /> : p.kind === "tens" ? <Bolt size={12} fill="#2A2140" /> : null}{p.text}</span>
            ))}
          </div>

          {!atActCard && (
            <div className="p-bottom">
              <div className="lines" aria-live="polite" key={beat.id}>
                {lines.map((l, i) => (
                  <LineView key={i} line={l} index={i} prev={lines[i - 1]} />
                ))}
                {shownReadAs && (
                  <span className={`read-as tone-${shownReadAs.tone} beat-line`} style={{ animationDelay: `${lines.length * 0.25}s` }} data-source={shownReadAs.source}>
                    <span className="tone" style={{ color: "var(--mist)" }}><i />Read as {shownReadAs.label}</span>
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
                  <div className={`choices${offered.length > 4 ? " dense" : ""}`} onClick={(e) => e.stopPropagation()}>
                    {offered.map((c, i) => (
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
                <span className="tap-hint" aria-hidden="true">
                  {beat.actEnd ? `Tap to finish Act ${beat.actEnd}` : beat.video?.once ? "Tap to skip" : "Tap to continue"}
                </span>
              )}
            </div>
          )}

          {atActCard && (
            <ActEnd
              game={game}
              act={game.actBreak!}
              onContinue={() => setGame(continueToNextAct(game))}
              onReplayAct={() => setGame(replayAct(game, game.actBreak!))}
              onRestart={restart}
              onRewind={doRewind}
              onLog={() => setShowLog(true)}
            />
          )}

          {showSave && !atActCard && (
            <SaveSheet
              game={game}
              onClose={() => {
                setShowSave(false);
                setProfile({ ...profile, savePromptSeen: true });
              }}
            />
          )}
          {showLog && <StoryLog game={game} onClose={() => setShowLog(false)} />}
          {showReset && <ResetSheet game={game} onConfirm={restart} onClose={() => setShowReset(false)} />}
        </main>

        <aside className="rail rail-right" aria-label="Player controls">
          <button className="gl-strong rail-btn" type="button" onClick={() => setProfile({ ...profile, sound: !profile.sound })} aria-pressed={profile.sound}>
            <Sound on={profile.sound} />{profile.sound ? "Sound on" : "Sound off"}
          </button>
          <button className="gl-strong rail-btn" type="button" onClick={doRewind} disabled={!canRewind}><Rewind />Rewind a move</button>
          <button className="gl-strong rail-btn" type="button" onClick={() => setShowLog(true)}><Book />The story so far</button>
          <button className="gl-strong rail-btn" type="button" onClick={fullScreen}><Expand />Full screen</button>
          <button className="gl-strong rail-btn" type="button" onClick={askReset} disabled={Boolean(pending)} data-reset><Restart />Reset story</button>
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10, fontSize: 14, fontWeight: 600, color: "var(--mist)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {(offered.length ? offered : [0, 1, 2]).map((_, i) => <span key={i} className="kbd">{i + 1}</span>)}pick a reply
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

function MeterRow({ label, raw, color, icon }: { label: string; raw: number; color: string; icon: React.ReactNode }) {
  return (
    <div role="img" aria-label={`${label} ${meter(raw)} of 10`} data-meter={label.toLowerCase()} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, whiteSpace: "nowrap" }}>
        {icon}{label}<span style={{ marginLeft: "auto", fontVariantNumeric: "tabular-nums" }}>{meter(raw)}<span style={{ color: "var(--mist)", fontWeight: 600 }}>/10</span></span>
      </span>
      <span className="meter-bar"><span style={{ width: `${meterValue(raw) * 10}%`, background: color }} /></span>
    </div>
  );
}

function FlagChips({ game, size = 26 }: { game: PlayState; size?: number }) {
  const f = game.flags;
  const chips = [
    f.odile_ally && "Odile is on your side",
    f.lies_caught > 0 && `Lies caught ${f.lies_caught}/3`,
    f.noticed_ticket_lie && "You caught her ticket lie",
    f.borrowed_shirt && "She has your shirt",
    f.washroom_reaction && { respectful: "You looked away", deflected: "You joked it off", lingered: "You looked too long" }[f.washroom_reaction],
    f.pillow_wall_status && { up: "Pillow wall: up", fell: "Pillow wall: fell", never_built: "Pillow wall: never built" }[f.pillow_wall_status],
    f.branch_path && { A: "Path: rooftop", B: "Path: fireside", C: "Path: bar" }[f.branch_path],
    f.blanket_shared && "Shared the blanket",
    f.stand_off_answer && { honest: "Stand-off: honest", all_in: "Stand-off: all in", heat: "Stand-off: heat", dodge: "Stand-off: dodge" }[f.stand_off_answer],
  ].filter(Boolean) as string[];
  if (!chips.length) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {chips.map((c) => <span key={c} className="chip" style={{ height: size, fontSize: 12 }}>{c}</span>)}
    </div>
  );
}

function Meters({ game }: { game: PlayState }) {
  return (
    <div className="gl-strong" style={{ display: "flex", flexDirection: "column", gap: 14, padding: "16px 18px", borderRadius: 26 }}>
      <MeterRow label="Connection" raw={game.stats.connection} color="var(--peach)" icon={<Heart />} />
      <MeterRow label="Tension" raw={game.stats.tension} color="var(--lilac)" icon={<Bolt />} />
      <FlagChips game={game} />
    </div>
  );
}

function BeatVisual({
  src,
  video,
  once,
  sound,
  alt,
  onEnded,
}: {
  src: string;
  video: string | null;
  once: boolean;
  sound: boolean;
  alt: string;
  onEnded: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  // Phones only autoplay muted. Try with sound when the player wants it, and drop to muted if refused.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = !sound;
    v.play()?.catch(() => {
      v.muted = true;
      v.play()?.catch(() => {
        /* autoplay blocked (e.g. low power mode): the poster still stays on screen */
      });
    });
  }, [sound, video]);

  if (video && !failed) {
    return (
      <video
        ref={ref}
        className="beat-img enter"
        src={video}
        poster={src}
        autoPlay
        muted
        loop={!once}
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-label={alt}
        onError={() => setFailed(true)}
        onEnded={once ? onEnded : undefined}
      />
    );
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
        <span className="label">{line.typed && <Pencil size={12} />}You{line.direction && !line.typed ? <span style={{ color: "var(--mist)", fontWeight: 600 }}>· {line.direction}</span> : null}</span>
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
  return (
    <button className="choice beat-line" type="button" onClick={onPick} style={{ animationDelay: `${0.2 + index * 0.06}s` }} data-choice={choice.key}>
      <span className="text">
        <span className="num rail-only" aria-hidden="true">{index + 1}</span>
        <span>{choice.quoted ? `"${choice.text}"` : choice.text}</span>
      </span>
      <span className={`tone tone-${choice.tone}`}><i />{choice.label}{choice.optional ? " · side move" : ""}</span>
    </button>
  );
}

function SaveSheet({ game, onClose }: { game: PlayState; onClose: () => void }) {
  const cloud = useCloudStatus();
  return (
    <>
      <div className="scrim" onClick={(e) => { e.stopPropagation(); onClose(); }} />
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="save-title" onClick={(e) => e.stopPropagation()}>
        <span className="grabber" aria-hidden="true" />
        <h2 id="save-title">Keep your spot?</h2>
        <p>
          {cloud === "synced"
            ? "You're 3 scenes into Room 404. Your progress is backed up to a guest profile on this browser. Accounts that keep it on every device are coming soon."
            : "You're 3 scenes into Room 404. Your progress is saved on this device. Accounts that keep it on every device are coming soon."}
        </p>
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

function ResetSheet({ game, onConfirm, onClose }: { game: PlayState; onConfirm: () => void; onClose: () => void }) {
  const pos = actPosition(getBeat(game.beatId).scene);
  return (
    <>
      <div className="scrim" style={{ zIndex: 30 }} onClick={(e) => { e.stopPropagation(); onClose(); }} />
      <div className="sheet" role="alertdialog" aria-modal="true" aria-labelledby="reset-title" aria-describedby="reset-desc" data-reset-sheet onClick={(e) => e.stopPropagation()} style={{ zIndex: 31 }}>
        <span className="grabber" aria-hidden="true" />
        <h2 id="reset-title">Start Room 404 over?</h2>
        <p id="reset-desc">
          You're in Act {pos.act.n}, scene {pos.index}. Resetting erases every choice, typed reply and flag from this run. Tension and Connection go back to 5 and you begin again at the first scene. Your name and pronouns stay.
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <span className="chip conn"><Heart />Connection {meter(game.stats.connection)}</span>
          <span className="chip tens"><Bolt />Tension {meter(game.stats.tension)}</span>
        </div>
        <button className="btn" type="button" onClick={onConfirm} data-confirm-reset>Reset and start over</button>
        <button className="btn2" type="button" onClick={onClose} autoFocus>Keep playing</button>
      </div>
    </>
  );
}

function StoryLog({ game, onClose }: { game: PlayState; onClose: () => void }) {
  const items = game.path.filter((id) => id !== "intro").map((id) => ({ id, scene: getBeat(id).scene, lines: beatLines(game, getBeat(id)) }));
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
          {items.map((it, idx) => {
            const s = getScene(it.scene);
            const header = it.scene !== lastScene ? <h3 key={`h${it.id}${idx}`}>Scene {s.label}: {s.title}</h3> : null;
            lastScene = it.scene;
            return (
              <div key={`${it.id}${idx}`} className="log">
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

function ActEnd({
  game,
  act,
  onContinue,
  onReplayAct,
  onRestart,
  onRewind,
  onLog,
}: {
  game: PlayState;
  act: number;
  onContinue: () => void;
  onReplayAct: () => void;
  onRestart: () => void;
  onRewind: () => void;
  onLog: () => void;
}) {
  const card = actEndCard(game, act) ?? { title: `Act ${act} complete`, line: "" };
  const actInfo = getAct(act);
  const nextAct = story.acts.find((a) => a.n === act + 1);
  const toBeContinued = game.finished;
  return (
    <div className="sheet act-end" role="dialog" aria-labelledby="end-title" data-act-end={act} onClick={(e) => e.stopPropagation()} style={{ gap: 14, paddingTop: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="chip" style={{ background: "var(--afterglow)", color: "var(--plum)", fontFamily: "var(--font-display)" }}>Act {act} complete</span>
        <span className="meta" style={{ fontSize: 14 }}>Room 404, Act {act} of 4</span>
      </div>
      <div>
        {toBeContinued && <span className="tbc">To be continued</span>}
        <h2 id="end-title" style={{ fontSize: 36, lineHeight: "38px" }}>{card.title}</h2>
        {card.line && <p style={{ marginTop: 8, fontSize: 17, color: "var(--frost)" }}>{card.line}</p>}
      </div>
      <div className="gl-strong" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, padding: "14px 16px", borderRadius: 22 }}>
        <MeterRow label="Connection" raw={game.stats.connection} color="var(--peach)" icon={<Heart />} />
        <MeterRow label="Tension" raw={game.stats.tension} color="var(--lilac)" icon={<Bolt />} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {actInfo.scenes.flatMap((n) =>
          sceneChoices(game, n).map((c) => {
            const choice = getScene(n).choices.find((x) => x.key === c.key)!;
            return <span key={`${n}${c.key}`} className="chip" style={{ height: 28, fontSize: 12 }}>S{getScene(n).label}: {choice.label}{c.typed ? " (typed)" : ""}</span>;
          }),
        )}
      </div>
      <FlagChips game={game} size={28} />

      {toBeContinued ? (
        <>
          <p style={{ fontSize: 14 }}>
            Act 4 is being written. Your path, Tension, Connection and every flag are saved, and the story picks up here when it lands.
          </p>
          <div className="endings-row">
            {["Sweet", "Bold", "Cliffhanger"].map((b) => (
              <div key={b} className="ending-slot" style={{ height: 52 }}><Lock />{b}</div>
            ))}
          </div>
          {act === 2 && <button className="btn" type="button" onClick={onRewind}>Pick another path</button>}
        </>
      ) : (
        <>
          <p style={{ fontSize: 14 }}>Up next: Act {nextAct?.n}, {nextAct?.title.toLowerCase()}. Tension, Connection and your choices carry over.</p>
          <button className="btn" type="button" onClick={onContinue} data-continue>Start Act {nextAct?.n}</button>
          {act === 2 && <button className="btn2" type="button" onClick={onRewind} style={{ fontSize: 16 }}>Pick another path</button>}
          <button className="btn2" type="button" onClick={onReplayAct} style={{ fontSize: 16 }}>Replay Act {act}</button>
        </>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {toBeContinued && <button className="btn2" type="button" onClick={onReplayAct} style={{ fontSize: 16 }}>Replay Act {act}</button>}
        <button className="btn2" type="button" onClick={onLog} style={{ fontSize: 16 }}>The story so far</button>
        {!toBeContinued && <Link className="btn2" href="/" style={{ fontSize: 16 }}>More stories</Link>}
      </div>
      {toBeContinued && <button className="link-btn" type="button" onClick={onRestart}>Start over from Act 1</button>}
    </div>
  );
}
