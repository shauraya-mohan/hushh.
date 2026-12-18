"use client";

import { Bookmark } from "@/components/icons";
import { useProgress } from "@/lib/storage";

export function SaveButton() {
  const [progress, setProgress] = useProgress();
  const saved = progress.saved.includes("room-404");
  return (
    <button
      className="btn2"
      type="button"
      aria-pressed={saved}
      onClick={() => setProgress((p) => ({ ...p, saved: saved ? p.saved.filter((s) => s !== "room-404") : [...p.saved, "room-404"] }))}
    >
      <Bookmark fill={saved ? "currentColor" : "none"} />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
