import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Next.js inlines its runtime scripts, so 'unsafe-inline' is needed for a fully
// static site (a nonce-based CSP would force every page to render per request).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
  // Contact page map embed only.
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

// The Keystatic editor (/keystatic) talks to GitHub from the browser in GitHub mode
// and shows GitHub avatars and uploaded images.
const editorCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://avatars.githubusercontent.com https://raw.githubusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.github.com https://raw.githubusercontent.com",
  "form-action 'self' https://github.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const editorHeaders = [
  { key: "Content-Security-Policy", value: editorCsp },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents / partialPrefetching are intentionally off: this is a
  // statically generated content site. See docs/ARCHITECTURE.md (Decision 2).
  poweredByHeader: false,
  // Keystatic's GitHub mode moves the local editor from localhost to 127.0.0.1
  // (GitHub's OAuth callback for local sign-in uses that address).
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const staticAssetHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=86400, stale-while-revalidate=604800",
      },
    ];
    // Later entries override earlier ones for the same header key.
    return [
      { source: "/:path*", headers: securityHeaders },
      // Photos and drawings: browsers keep them for a day (and use the kept
      // copy for a week while checking for a newer one) instead of asking the
      // server again on every visit (owner's report of slow photos, 15 Dec
      // 2026). A replaced photo shows within a day.
      { source: "/images/:path*", headers: staticAssetHeaders },
      { source: "/doodles/:path*", headers: staticAssetHeaders },
      { source: "/keystatic/:path*", headers: editorHeaders },
      { source: "/keystatic", headers: editorHeaders },
      { source: "/api/keystatic/:path*", headers: editorHeaders },
    ];
  },
};

export default nextConfig;
