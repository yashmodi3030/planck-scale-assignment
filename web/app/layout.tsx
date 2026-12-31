import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Anek_Latin } from "next/font/google";
import "./globals.css";

const latin = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--latin" });
const devanagari = Anek_Devanagari({ subsets: ["devanagari"], variable: "--devanagari" });

export const metadata: Metadata = {
  title: "Promise Desk",
  description: "Helps the front desk of a diagnostic lab tell patients about a late report before they have to ask.",
};
export const viewport: Viewport = { themeColor: "#e9f0f3" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${latin.variable} ${devanagari.variable}`}>
      <body>{children}</body>
    </html>
  );
}
