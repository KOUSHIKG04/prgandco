import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import { site } from "@/config/site";
import { env } from "@/lib/env";
import "./globals.css";

// next/font downloads these at build time and serves them from this site,
// so visitors' browsers never contact Google.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});
const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  weight: "400", // wordmark only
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
