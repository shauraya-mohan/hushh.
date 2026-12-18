import type { Metadata, Viewport } from "next";
import { Fredoka, Quicksand } from "next/font/google";
import { CloudSync } from "@/components/CloudSync";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-fredoka" });
const quicksand = Quicksand({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-quicksand" });

export const metadata: Metadata = {
  title: "hushh. Stories that flirt back",
  description: "Room 404: get snowed in with a stranger. A playable anime romance.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#171029",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${quicksand.variable}`}>
      <body>
        {children}
        <CloudSync />
      </body>
    </html>
  );
}
