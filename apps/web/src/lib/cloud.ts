"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { getBeat, loadState, story } from "@/story/engine";
import type { PlayState } from "@/story/types";
import { getSupabase } from "./supabase";
import { setCloudStatus as setStatus } from "./cloud-status";
import { type ActCompletion, DEFAULT_PROFILE, DEFAULT_PROGRESS, KEYS, type Profile, type Progress, onWrite, readRaw, write } from "./storage";

// Mirrors the localStorage save, profile and act completions to Supabase under an anonymous
// user. localStorage stays the source of truth during play, so the game never waits on the network.

const STORY_ID = story.id;
const MAX_REWIND_UPLOADED = 25;

export function saveRow(userId: string, s: PlayState) {
  const beat = getBeat(s.beatId);
  return {
    user_id: userId,
    story_id: STORY_ID,
    version: s.version,
    beat_id: s.beatId,
    act: beat.act,
    scene: beat.scene,
    tension: s.stats.tension,
    connection: s.stats.connection,
    flags: s.flags,
    choices: s.choices,
    act_break: s.actBreak,
    finished: s.finished,
    state: { ...s, rewind: s.rewind.slice(-MAX_REWIND_UPLOADED) },
    client_updated_at: new Date(s.updatedAt).toISOString(),
  };
}

export function profileRow(userId: string, p: Profile, progress: Progress) {
  return {
    id: userId,
    display_name: p.name.slice(0, 24) || null,
    pronouns: p.pronouns,
    age_confirmed: p.ageConfirmed,
    sound: p.sound,
    onboarded: p.onboarded,
    save_prompt_seen: p.savePromptSeen,
    saved_stories: progress.saved.slice(0, 50),
  };
}

export function completionRow(userId: string, c: ActCompletion) {
  return {
    user_id: userId,
    story_id: STORY_ID,
    act: c.act,
    final_choice: c.finalChoice,
    tension: c.stats.tension,
    connection: c.stats.connection,
    flags: c.flags ?? { lies_caught: c.lies_caught, odile_ally: c.odile_ally },
    completed_at: new Date(c.at).toISOString(),
  };
}

async function pull(sb: SupabaseClient, uid: string) {
  const [profileRes, saveRes, doneRes] = await Promise.all([
    sb.from("player_profiles").select("*").eq("id", uid).maybeSingle(),
    sb.from("story_saves").select("state, client_updated_at").eq("user_id", uid).eq("story_id", STORY_ID).maybeSingle(),
    sb.from("story_completions").select("*").eq("user_id", uid).eq("story_id", STORY_ID),
  ]);
  for (const r of [profileRes, saveRes, doneRes]) if (r.error) throw r.error;

  const localProfile = { ...DEFAULT_PROFILE, ...(readRaw<Profile>(KEYS.profile) ?? {}) };
  const remoteProfile = profileRes.data;
  if (remoteProfile && !localProfile.onboarded && remoteProfile.onboarded) {
    write<Profile>(
      KEYS.profile,
      {
        ...localProfile,
        name: remoteProfile.display_name ?? "",
        pronouns: remoteProfile.pronouns ?? "they",
        ageConfirmed: remoteProfile.age_confirmed,
        sound: remoteProfile.sound,
        onboarded: remoteProfile.onboarded,
        savePromptSeen: remoteProfile.save_prompt_seen,
      },
      { silent: true },
    );
  }

  const localSave = loadState(readRaw(KEYS.save));
  const remoteSave = saveRes.data ? loadState(saveRes.data.state) : null;
  if (remoteSave && (!localSave || remoteSave.updatedAt > localSave.updatedAt)) write(KEYS.save, remoteSave, { silent: true });

  const progress = { ...DEFAULT_PROGRESS, ...(readRaw<Progress>(KEYS.progress) ?? {}) };
  const known = new Set(progress.completions.map((c) => c.at));
  const fromCloud: ActCompletion[] = (doneRes.data ?? [])
    .map((r) => ({
      act: r.act,
      finalChoice: r.final_choice,
      stats: { tension: r.tension, connection: r.connection },
      flags: r.flags,
      lies_caught: r.flags?.lies_caught ?? 0,
      odile_ally: Boolean(r.flags?.odile_ally),
      at: Date.parse(r.completed_at),
    }))
    .filter((c) => !known.has(c.at) && story.acts.some((a) => a.n === c.act));
  const saved = Array.from(new Set([...progress.saved, ...((remoteProfile?.saved_stories as string[] | null) ?? [])]));
  if (fromCloud.length || saved.length !== progress.saved.length) {
    write<Progress>(KEYS.progress, { saved, completions: [...progress.completions, ...fromCloud].sort((a, b) => a.at - b.at) }, { silent: true });
  }
}

async function push(sb: SupabaseClient, uid: string, keys: Set<string>) {
  const jobs: PromiseLike<{ error: unknown }>[] = [];
  const progress = { ...DEFAULT_PROGRESS, ...(readRaw<Progress>(KEYS.progress) ?? {}) };
  if (keys.has(KEYS.profile) || keys.has(KEYS.progress)) {
    const profile = { ...DEFAULT_PROFILE, ...(readRaw<Profile>(KEYS.profile) ?? {}) };
    jobs.push(sb.from("player_profiles").upsert(profileRow(uid, profile, progress)));
  }
  if (keys.has(KEYS.save)) {
    const s = loadState(readRaw(KEYS.save));
    if (s) jobs.push(sb.from("story_saves").upsert(saveRow(uid, s), { onConflict: "user_id,story_id" }));
  }
  if (keys.has(KEYS.progress) && progress.completions.length) {
    jobs.push(
      sb
        .from("story_completions")
        .upsert(progress.completions.filter((c) => story.acts.some((a) => a.n === c.act)).map((c) => completionRow(uid, c)), {
          onConflict: "user_id,story_id,act,completed_at",
          ignoreDuplicates: true,
        }),
    );
  }
  const results = await Promise.all(jobs);
  const failed = results.find((r) => r.error);
  if (failed) throw failed.error;
}

/** Deletes the player's cloud save for this story. Profile and act completions stay. */
export async function deleteCloudSave(sb: SupabaseClient, uid: string): Promise<void> {
  const { error } = await sb.from("story_saves").delete().eq("user_id", uid).eq("story_id", STORY_ID);
  if (error) throw error;
}

interface SyncState {
  sb: SupabaseClient;
  uid: string | null;
  dirty: Set<string>;
  inflight: Promise<void> | null;
}
let sync: SyncState | null = null;

/** Drops the cloud copy of the save after a reset. The fresh local save uploads with the next move. */
export async function clearCloudSave(): Promise<void> {
  if (!sync) return;
  sync.dirty.delete(KEYS.save);
  // Without a session yet, the first sync finds the local save newer and uploads it over the old one.
  if (!sync.uid) return;
  await sync.inflight;
  try {
    await deleteCloudSave(sync.sb, sync.uid);
  } catch (err) {
    sync.dirty.add(KEYS.save);
    console.warn("[hushh] Could not clear the cloud save, it will be overwritten on the next sync:", err);
  }
}

/** Starts the sync once per page load and keeps it for the page's lifetime. A no-op without Supabase. */
export function startCloudSync(): void {
  const sb = getSupabase();
  if (!sb || sync) return;
  const state: SyncState = { sb, uid: null, dirty: new Set<string>(), inflight: null };
  sync = state;
  const { dirty } = state;
  let timer: number | undefined;

  const flush = async () => {
    window.clearTimeout(timer);
    const uid = state.uid;
    if (!uid || !dirty.size) return;
    const keys = new Set(dirty);
    dirty.clear();
    const job = push(sb, uid, keys);
    state.inflight = job.catch(() => {});
    try {
      await job;
      setStatus("synced");
    } catch (err) {
      keys.forEach((k) => dirty.add(k));
      setStatus("error");
      console.warn("[hushh] Cloud save failed, keeping the local copy:", err);
    }
  };

  onWrite((key) => {
    if (key !== KEYS.profile && key !== KEYS.save && key !== KEYS.progress) return;
    dirty.add(key);
    window.clearTimeout(timer);
    timer = window.setTimeout(flush, 1200);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flush();
  });

  (async () => {
    try {
      const { data } = await sb.auth.getSession();
      let session = data.session;
      if (!session) {
        const res = await sb.auth.signInAnonymously();
        if (res.error) throw res.error;
        session = res.data.session;
      }
      if (!session) throw new Error("no session");
      state.uid = session.user.id;
      await pull(sb, state.uid);
      [KEYS.profile, KEYS.save, KEYS.progress].forEach((k) => dirty.add(k));
      await flush();
    } catch (err) {
      setStatus("error");
      console.warn("[hushh] Cloud saves are unavailable, playing with local saves only:", err);
    }
  })();
}
