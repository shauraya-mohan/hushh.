"use client";

import { useEffect, useMemo } from "react";
import { loadState, newGame } from "@/story/engine";
import { useProfile, useSave } from "@/lib/storage";
import { Onboarding } from "./Onboarding";
import { Player } from "./Player";

export function PlayerApp({ fresh }: { fresh: boolean }) {
  const [profile, setProfile, hydrated] = useProfile();
  const [save, setSave] = useSave();
  const game = useMemo(() => loadState(save), [save]);

  useEffect(() => {
    if (!hydrated) return;
    if (fresh || !game) setSave(newGame());
    else if (save && save.version !== game.version) setSave(game);
    if (fresh) window.history.replaceState(null, "", "/play/room-404");
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!hydrated) return <div className="player-bg" />;
  if (!profile.onboarded || !profile.ageConfirmed) return <Onboarding profile={profile} onDone={setProfile} />;
  if (!game) return <div className="player-bg" />;
  return <Player game={game} setGame={setSave} profile={profile} setProfile={setProfile} />;
}
