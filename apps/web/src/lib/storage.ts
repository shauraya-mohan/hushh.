"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ChoiceKey, Flags, PlayState, Stats } from "@/story/types";

// localStorage is the source of truth on the device. When Supabase is configured,
// lib/cloud.ts mirrors these keys to the player's anonymous profile.
export const KEYS = {
  profile: "hushh.profile.v1",
  save: "hushh.save.room-404.v1",
  progress: "hushh.progress.v1",
} as const;

export type Pronouns = "she" | "he" | "they";

export interface Profile {
  ageConfirmed: boolean;
  name: string;
  pronouns: Pronouns;
  sound: boolean;
  onboarded: boolean;
  savePromptSeen: boolean;
  createdAt: number;
}

export interface ActCompletion {
  act: number;
  finalChoice: ChoiceKey;
  stats: Stats;
  flags?: Flags;
  lies_caught: number;
  odile_ally: boolean;
  at: number;
}

export interface Progress {
  saved: string[];
  completions: ActCompletion[];
}

export const DEFAULT_PROFILE: Profile = {
  ageConfirmed: false,
  name: "",
  pronouns: "they",
  sound: true,
  onboarded: false,
  savePromptSeen: false,
  createdAt: 0,
};

export const DEFAULT_PROGRESS: Progress = { saved: [], completions: [] };

const listeners = new Set<() => void>();
const writeListeners = new Set<(key: string) => void>();

/** Called after every local write, with the key that changed. Used by the cloud sync. */
export function onWrite(cb: (key: string) => void): () => void {
  writeListeners.add(cb);
  return () => void writeListeners.delete(cb);
}
const cache = new Map<string, { raw: string | null; value: unknown }>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key && e.key.startsWith("hushh.")) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function read<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return fallback;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = fallback;
  if (raw) {
    try {
      value = { ...fallback, ...JSON.parse(raw) } as T;
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

export function readRaw<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function write<T>(key: string, value: T | null, opts: { silent?: boolean } = {}) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: keep playing in memory */
  }
  listeners.forEach((l) => l());
  if (!opts.silent) writeListeners.forEach((l) => l(key));
}

/** Returns [value, setValue, hydrated]. Value is the fallback until the client has mounted. */
export function useStored<T>(key: string, fallback: T): [T, (next: T | ((prev: T) => T) | null) => void, boolean] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key, fallback),
    () => fallback,
  );
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const set = useCallback(
    (next: T | ((prev: T) => T) | null) => {
      const resolved = typeof next === "function" ? (next as (p: T) => T)(read(key, fallback)) : next;
      write(key, resolved);
    },
    [key, fallback],
  );
  return [value, set, hydrated];
}

export const useProfile = () => useStored<Profile>(KEYS.profile, DEFAULT_PROFILE);
export const useProgress = () => useStored<Progress>(KEYS.progress, DEFAULT_PROGRESS);
export const useSave = () => useStored<PlayState | null>(KEYS.save, null as PlayState | null);
