"use client";

import { useEffect } from "react";
import { newGame, story } from "@/story/engine";
import type { PlayState } from "@/story/types";
import { useProfile, useSave } from "@/lib/storage";
import { Onboarding } from "./Onboarding";
import { Player } from "./Player";

function validSave(s: PlayState | null): s is PlayState {
  return Boolean(s && s.version === 1 && story.beats[s.beatId] && Array.isArray(s.path) && s.stats);
}

export function PlayerApp({ fresh }: { fresh: boolean }) {
  const [profile, setProfile, hydrated] = useProfile();
  const [save, setSave] = useSave();

  useEffect(() => {
    if (!hydrated) return;
    if (fresh || !validSave(save)) setSave(newGame());
    if (fresh) window.history.replaceState(null, "", "/play/room-404");
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!hydrated) return <div className="player-bg" />;
  if (!profile.onboarded || !profile.ageConfirmed) return <Onboarding profile={profile} onDone={setProfile} />;
  if (!validSave(save)) return <div className="player-bg" />;
  return <Player game={save} setGame={setSave} profile={profile} setProfile={setProfile} />;
}
