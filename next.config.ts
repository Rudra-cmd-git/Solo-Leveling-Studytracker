import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every authenticated route reads the session cookie, so the whole app is
  // rendered dynamically. Cache Components would require wrapping each of
  // those reads in Suspense boundaries for no benefit here.
  poweredByHeader: false,
  // Next 16 only serves the dev server to localhost/loopback origins. These
  // entries let a phone on the same Wi-Fi open the machine's LAN IP. The exact
  // IP plus a subnet wildcard, so a DHCP reassignment does not break testing.
  allowedDevOrigins: ["10.190.140.73", "10.190.140.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
