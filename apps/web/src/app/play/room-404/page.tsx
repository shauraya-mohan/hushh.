import type { Metadata } from "next";
import { PlayerApp } from "@/components/player/PlayerApp";
import "../player.css";

export const metadata: Metadata = { title: "Room 404, Act 1 | hushh." };

export default async function PlayPage({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const { new: fresh } = await searchParams;
  return <PlayerApp fresh={fresh === "1"} />;
}
