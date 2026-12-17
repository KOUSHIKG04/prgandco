import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import { site } from "@/config/site";
import { env } from "@/lib/env";
import "./globals.css";

// next/font downloads these at build time and serves them from this site,
// so visitors' browsers never contact Google.
// Inter for text (a free lookalike of Diatype, after rogo.com, 16 Dec 2026);
// Libre Baskerville for the wordmark and all large headings (17 Dec 2026).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"], // italic for key phrases in profiles and pages
  display: "swap",
});
const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: "400", // "PRG & Co." wordmark and h1/h2 headings
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: env.siteUrl ? new URL(env.siteUrl) : undefined,
  title: {
    default: `${site.name}, ${site.descriptor}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.name}, ${site.descriptor}.`,
  robots: { index: env.indexable, follow: env.indexable },
  formatDetection: { telephone: false, email: false, address: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${inter.variable} ${baskerville.variable}`}
    >
      {/* Site chrome lives in app/(site)/layout.tsx, so /keystatic renders without it. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
