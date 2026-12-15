import type { NextConfig } from "next";

const cleanOrigin = (value: string | undefined) => value?.trim().replace(/\/+$/, "") || undefined;

/** Lingua Map v3 is built with basePath "/lingua-map", so paths are forwarded unchanged. */
const linguaMapOrigin =
  cleanOrigin(process.env.LINGUA_MAP_ORIGIN) ?? "https://lingua-map-v3.vercel.app";

/**
 * Dala Dari will be built with basePath "/dala-dari". Until DALA_DARI_ORIGIN is
 * set (see .env.example) no rewrite is registered and the path 404s.
 */
const dalaDariOrigin = cleanOrigin(process.env.DALA_DARI_ORIGIN);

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
    const rewrites = [
      { source: "/lingua-map", destination: `${linguaMapOrigin}/lingua-map` },
      { source: "/lingua-map/:path*", destination: `${linguaMapOrigin}/lingua-map/:path*` },
    ];
    if (dalaDariOrigin) {
      rewrites.push(
        { source: "/dala-dari", destination: `${dalaDariOrigin}/dala-dari` },
        { source: "/dala-dari/:path*", destination: `${dalaDariOrigin}/dala-dari/:path*` },
      );
    }
    return rewrites;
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
