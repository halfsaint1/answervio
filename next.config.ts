import type { NextConfig } from "next";

/** Allow the self-hosted LobbyStack widget iframe to request the microphone for browser voice tests. */
const lobbyOrigin = (process.env.NEXT_PUBLIC_LOBBYSTACK_ORIGIN ?? "").replace(/\/$/, "");
const microphonePolicy = lobbyOrigin
  ? `camera=(), microphone=(self "${lobbyOrigin}"), geolocation=(), interest-cohort=()`
  : "camera=(), microphone=(), geolocation=(), interest-cohort=()";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: microphonePolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    deviceSizes: [360, 480, 640, 768, 960, 1200, 1440, 1920],
    imageSizes: [96, 160, 240, 320],
  },
  turbopack: {
    rules: {
      // Keep component styles as CSS Modules, only the global entry needs Tailwind.
      "*globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
