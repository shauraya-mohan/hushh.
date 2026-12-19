import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const stroke = (size = 20, p: P) => ({ viewBox: "0 0 20 20", width: size, height: size, fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, ...p });

export const Heart = ({ size = 14, ...p }: P) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="#FFC9A8" aria-hidden="true" {...p}><path d="M8 14S2 10.4 2 6.3A3.1 3.1 0 0 1 8 5a3.1 3.1 0 0 1 6 1.3C14 10.4 8 14 8 14z" /></svg>
);
export const Bolt = ({ size = 14, ...p }: P) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="#C9B8FF" aria-hidden="true" {...p}><path d="M9 1L3 9h4l-1 6 7-9H9z" /></svg>
);
export const Back = ({ size = 20, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={2.2}><path d="M12.5 4.5L7 10l5.5 5.5" /></svg>);
export const Play = ({ size = 20, ...p }: P) => (
  <svg viewBox="0 0 20 20" width={size} height={size} fill="currentColor" aria-hidden="true" {...p}><path d="M6 3.8v12.4a.8.8 0 0 0 1.2.7l10-6.2a.8.8 0 0 0 0-1.4l-10-6.2a.8.8 0 0 0-1.2.7z" /></svg>
);
export const Pencil = ({ size = 18, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.7}><path d="M13.5 3.5l3 3L7 16l-3.5.5L4 13z" /></svg>);
export const Send = ({ size = 18, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={2}><path d="M4 10h11M11 5.5L15.5 10 11 14.5" /></svg>);
export const Sound = ({ size = 20, on = true, ...p }: P & { on?: boolean }) => (
  <svg {...stroke(size, p)} strokeWidth={1.7}><path d="M4 8v4h3l4 3V5L7 8z" />{on ? <path d="M14 7.5a3.5 3.5 0 0 1 0 5" /> : <path d="M14 8l4 4M18 8l-4 4" />}</svg>
);
export const Rewind = ({ size = 20, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.7}><path d="M4 4v4.5h4.5" /><path d="M4.6 8.5A6.5 6.5 0 1 1 3.5 12" /></svg>);
export const Restart = ({ size = 20, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.7}><path d="M16 4v4.5h-4.5" /><path d="M15.4 8.5A6.5 6.5 0 1 0 16.5 12" /></svg>);
export const Book = ({ size = 20, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.7}><path d="M5 4h10v12H5z" /><path d="M8 8h4M8 11h4" /></svg>);
export const Expand = ({ size = 20, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.7}><path d="M4 8V4h4M16 8V4h-4M4 12v4h4M16 12v4h-4" /></svg>);
export const Check = ({ size = 13, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={2.6}><path d="M4.5 10.5l3.5 3.5 7.5-8" /></svg>);
export const Lock = ({ size = 14, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.8}><rect x="5" y="9" width="10" height="8" rx="2" /><path d="M7 9V7a3 3 0 0 1 6 0v2" /></svg>);
export const Close = ({ size = 20, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={2.2}><path d="M5 5l10 10M15 5L5 15" /></svg>);
export const Search = ({ size = 18, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={2}><circle cx="9" cy="9" r="5.5" /><path d="M13.5 13.5L17 17" /></svg>);
export const Bookmark = ({ size = 18, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.8}><path d="M6 3.5h8v13l-4-3-4 3z" /></svg>);
export const Share = ({ size = 18, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.8}><path d="M10 13V3.5M6.5 7L10 3.5 13.5 7M4 11v5h12v-5" /></svg>);
export const Wave = ({ size = 18, ...p }: P) => (<svg {...stroke(size, p)} strokeWidth={1.8}><path d="M3 10h1.5M6.5 6v8M10 3.5v13M13.5 6.5v7M16.5 9v2" /></svg>);
