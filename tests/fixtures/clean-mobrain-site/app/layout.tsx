import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";

const fontAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-ar" });
const fontEn = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-en" });

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL("https://example.com"),
    title: "Clean MoBrain Studio",
    description: "Editorial architecture studio and digital consultancy.",
    verification: {
      google: "gsc-verification-token",
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${fontAr.variable} ${fontEn.variable}`}>
      <body>{children}</body>
    </html>
  );
}
