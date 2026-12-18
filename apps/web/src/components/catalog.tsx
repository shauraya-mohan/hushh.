import Link from "next/link";

export interface CatalogStory {
  id: string;
  title: string;
  meta: string;
  cover?: string;
  blob?: "a" | "b";
  badge?: "New" | "Soon";
  href?: string;
  focus?: string;
}

export const CATALOG: CatalogStory[] = [
  { id: "room-404", title: "Room 404", meta: "Fake dating, one bed. 22 scenes", cover: "/brand/scene-hana.jpg", badge: "New", href: "/story/room-404", focus: "50% 10%" },
  { id: "aquarium", title: "Night Shift at the Aquarium", meta: "Coworkers, slow burn. 18 scenes", cover: "/brand/cover-aquarium.jpg", badge: "Soon", focus: "45% 22%" },
  { id: "umbrella", title: "Wrong Umbrella", meta: "Enemies to lovers. 20 scenes", cover: "/brand/cover-umbrella.jpg", badge: "Soon", focus: "50% 20%" },
  { id: "last-train", title: "Last Train Home", meta: "Second chance. 16 scenes", blob: "a", badge: "Soon" },
  { id: "studio-b", title: "Encore at Studio B", meta: "Rivals, after hours. 19 scenes", blob: "b", badge: "Soon" },
  { id: "plus-one", title: "The Plus-One", meta: "Wedding date. Soon", blob: "a", badge: "Soon" },
];

export function StoryCover({ s, height = 260 }: { s: CatalogStory; height?: number }) {
  const inner = (
    <>
      <div className={`cover ${s.blob ? `blob-${s.blob}` : ""}`} style={{ height }}>
        {s.cover && <img className="pic" src={s.cover} alt="" style={{ objectPosition: s.focus }} />}
        <div className="shade" />
        {s.badge && <span className="badge">{s.badge}</span>}
        <span className="title">{s.title}</span>
      </div>
      <div className="meta" style={{ marginTop: 10 }}>{s.meta}</div>
    </>
  );
  return s.href ? (
    <Link href={s.href} className="lift" style={{ display: "block" }} aria-label={s.title}>{inner}</Link>
  ) : (
    <div aria-label={`${s.title}, coming soon`}>{inner}</div>
  );
}

export function SceneSegments({ current, total, frac }: { current: number; total: number; frac: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))`, gap: 5 }} role="img" aria-label={`Scene ${current} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="seg"><span style={{ width: i + 1 < current ? "100%" : i + 1 === current ? `${Math.round(frac * 100)}%` : "0%" }} /></div>
      ))}
    </div>
  );
}
