"use client";

import { useSyncExternalStore } from "react";

export type CloudStatus = "off" | "connecting" | "synced" | "error";

export const cloudConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
);

let status: CloudStatus = cloudConfigured ? "connecting" : "off";
const listeners = new Set<() => void>();

export function setCloudStatus(s: CloudStatus) {
  status = s;
  listeners.forEach((l) => l());
}

export function useCloudStatus(): CloudStatus {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => void listeners.delete(cb);
    },
    () => status,
    () => "off",
  );
}
