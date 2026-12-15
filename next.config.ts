import type { NextConfig } from "next";
import { resolveDalaDariOrigin, resolveLinguaMapOrigin } from "./lib/origins";

/** Lingua Map v3 is built with basePath "/lingua-map", so paths are forwarded unchanged. */
const linguaMapOrigin = resolveLinguaMapOrigin();

/**
 * Dala Dari is built with basePath "/dala-dari". Defaults to the live
 * kazakhtradmed-v2 deployment; override with DALA_DARI_ORIGIN (or `off`).
 */
const dalaDariOrigin = resolveDalaDariOrigin();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // Self-hosted Next proxies external rewrites with a 30 s default timeout.
    // Lingua Map's report endpoint can take up to its 120 s maxDuration.
    proxyTimeout: 125_000,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    /**
     * Proxy zone apps in `beforeFiles` so App Router RSC / prefetch
     * requests are forwarded before this host tries to resolve the path
     * (and 404). Default array rewrites run as afterFiles and break
     * soft-nav RSC for the exact `/lingua-map` and `/dala-dari` roots.
     * See next.js#69296.
     */
    const zoneApps = [
      { source: "/lingua-map", destination: `${linguaMapOrigin}/lingua-map` },
      { source: "/lingua-map/:path*", destination: `${linguaMapOrigin}/lingua-map/:path*` },
    ];
    if (dalaDariOrigin) {
      zoneApps.push(
        { source: "/dala-dari", destination: `${dalaDariOrigin}/dala-dari` },
        { source: "/dala-dari/:path*", destination: `${dalaDariOrigin}/dala-dari/:path*` },
      );
    }
    return { beforeFiles: zoneApps };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // Every path except /lingua-map keeps the camera disabled.
        source: "/((?!lingua-map(?:/|$)).*)",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
      {
        // Exact root + nested paths ( :path* alone can miss the bare /lingua-map ).
        source: "/lingua-map",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
      {
        // Lingua Map's tongue capture needs the camera, on its own origin only.
        source: "/lingua-map/:path*",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
