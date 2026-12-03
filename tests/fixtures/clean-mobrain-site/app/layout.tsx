import type { Metadata } from "next";
import { Alexandria, Bricolage_Grotesque, Outfit, Readex_Pro } from "next/font/google";

const fontDisplayAr = Alexandria({ subsets: ["arabic"], weight: ["600", "700", "800"], variable: "--font-display-ar" });
const fontAr = Readex_Pro({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-ar" });
const fontDisplayEn = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display-en" });
const fontEn = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-en" });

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
    <html lang="ar" dir="rtl" className={`${fontDisplayAr.variable} ${fontAr.variable} ${fontDisplayEn.variable} ${fontEn.variable}`}>
      <body>{children}</body>
    </html>
  );
}
