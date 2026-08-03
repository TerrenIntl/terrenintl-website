import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Needed for GitHub Codespaces: the browser hits the forwarded
  // *.app.github.dev URL, but the dev server sees the request from a
  // different internal origin, which Next.js blocks by default for
  // hot-reload/dev resources. This allowlists both.
  allowedDevOrigins: ["127.0.0.1", "*.app.github.dev"],
};

export default nextConfig;