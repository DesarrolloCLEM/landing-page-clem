import type { NextConfig } from "next";

import { legacyRedirects } from "./src/config/redirects";

const isDev = process.env.NODE_ENV === "development";
// Vercel sets VERCEL=1 during its builds; local builds and `next start` don't have it.
const isVercel = process.env.VERCEL === "1";
// Vercel preview deployments inject the Vercel Toolbar (comments, feedback) from vercel.live.
const isVercelPreview = process.env.VERCEL_ENV === "preview";

const vercelToolbar = isVercelPreview ? ["https://vercel.live"] : [];

/**
 * Content Security Policy. Pages are prerendered at build time, so nonces are not possible
 * (they need dynamic rendering): inline scripts are allowed with 'unsafe-inline', which is
 * acceptable while no user content is rendered as HTML. See the `security` skill before
 * adding any external origin, and add it to the narrowest directive only.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    // React needs eval in development for debugging; Vercel Analytics loads its debug script.
    ...(isDev ? ["'unsafe-eval'", "https://va.vercel-scripts.com"] : []),
    ...vercelToolbar,
  ].join(" "),
  ["style-src 'self' 'unsafe-inline'", ...vercelToolbar].join(" "),
  ["img-src 'self' data: blob:", ...vercelToolbar].join(" "),
  ["font-src 'self'", ...vercelToolbar].join(" "),
  "media-src 'self'",
  [
    "connect-src 'self'",
    ...(isDev ? ["ws:"] : []),
    ...(isVercelPreview ? ["https://vercel.live", "wss://ws-us3.pusher.com"] : []),
  ].join(" "),
  // Google Maps embed (MapEmbed component).
  ["frame-src https://www.google.com", ...vercelToolbar].join(" "),
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  // Only on Vercel (HTTPS): a local `pnpm start` opened over plain HTTP would lose its CSS and JS.
  ...(isVercel ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // No includeSubDomains/preload: other subdomains of the clinic may not serve HTTPS yet.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  images: {
    // A single allowed quality: every image is served at 90, because `quality` values outside
    // this list are coerced to the closest allowed one (including the default of 75).
    qualities: [90],
  },
  // The legacy WordPress URLs end with a slash; keep the same format.
  trailingSlash: true,
  partialPrefetching: true,
  experimental: {
    // Without this, Next 16.5 rewrites AGENTS.md on every `next dev` and can stop builds run by agents
    // to show upgrade reminders. Upgrades go through the team's PR flow instead.
    agentUpgrade: false,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Legacy URLs answer with 301 (not 308) so search engines and old clients treat them as moved.
  async redirects() {
    return legacyRedirects.map(({ source, destination }) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
