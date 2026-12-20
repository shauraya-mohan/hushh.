"use client";

import Link from "next/link";
import { useProfile } from "@/lib/storage";
import { Search } from "./icons";

export function TopNav({ current }: { current: "explore" | "library" | null }) {
  const [profile] = useProfile();
  const initial = (profile.name || "You").trim().charAt(0).toUpperCase();
  return (
    <nav className="gl topnav" aria-label="Main">
      <Link href="/" className="wordmark" aria-label="hushh, home">hushh<span>.</span></Link>
      <div style={{ display: "flex", gap: 2 }}>
        <Link href="/" className="nav" aria-current={current === "explore" ? "page" : undefined}>Explore</Link>
        <Link href="/library" className="nav" aria-current={current === "library" ? "page" : undefined}>Library</Link>
        <Link href="/#create" className="nav">Create</Link>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button className="iconbtn" aria-label="Search stories" type="button"><Search /></button>
        <Link href="/library" className="avatar" aria-label="Your library and profile">{initial}</Link>
      </div>
    </nav>
  );
}

export function Footer() {
  return <footer className="footer-note">Hushh stories are fiction, written for adults. Every character is 21 or older.</footer>;
}
