"use client";

import { useEffect } from "react";
import { cloudConfigured } from "@/lib/cloud-status";

/** Mounted once in the root layout. Loads the Supabase sync only when it is configured. */
export function CloudSync() {
  useEffect(() => {
    if (!cloudConfigured) return;
    void import("@/lib/cloud").then((m) => m.startCloudSync());
  }, []);
  return null;
}
