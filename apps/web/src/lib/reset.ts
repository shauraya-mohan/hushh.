"use client";

import { newGame } from "@/story/engine";
import type { PlayState } from "@/story/types";
import { cloudConfigured } from "./cloud-status";
import { KEYS, write } from "./storage";

/**
 * Wipes the Room 404 run on this device and in the cloud save, and returns the fresh state at
 * Act 1's first beat. The profile (name, pronouns, onboarding) and finished-act records stay.
 */
export function resetStory(now = Date.now()): PlayState {
  const state = newGame(now);
  // Silent so the sync does not upload the fresh save before the old cloud row is deleted.
  write(KEYS.save, state, { silent: true });
  if (cloudConfigured) void import("./cloud").then((m) => m.clearCloudSave());
  return state;
}
