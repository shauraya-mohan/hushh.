import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Only the public project URL and the anon / publishable key belong here. Row Level Security
// in supabase/migrations is what keeps each player to their own rows.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True when the key is a secret / service-role key, which must never reach a browser. */
export function isPrivilegedKey(k: string): boolean {
  if (k.startsWith("sb_secret_")) return true;
  const parts = k.split(".");
  if (parts.length !== 3) return false;
  try {
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"))) as { role?: string };
    return payload.role === "service_role";
  } catch {
    return false;
  }
}

let client: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  if (!url || !key) return (client = null);
  if (isPrivilegedKey(key)) {
    console.error("[hushh] The Supabase key in NEXT_PUBLIC_* is a service-role / secret key. Use the anon or publishable key. Cloud saves are off.");
    return (client = null);
  }
  client = createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: "hushh.auth" },
  });
  return client;
}
