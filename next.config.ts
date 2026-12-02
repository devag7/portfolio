import type { NextConfig } from "next";

// DEPLOY_TARGET=cloudflare builds a static export into out/, served by the
// Cloudflare Worker in cloudflare/worker.js (see wrangler.jsonc). That Worker
// applies the redirects, the Markdown rewrite and the headers below, which a
// static export can't carry. Any other build keeps the Node server output.
const cloudflare = process.env.DEPLOY_TARGET === "cloudflare";

const serverConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    // The project's original Vercel address still serves this site; send people and crawlers to the real domain.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "dev-agarwalla-portfolio.vercel.app" }],
        destination: "https://me.devshipit.com/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      // Agents that ask for Markdown get the Markdown twin of the homepage (acceptmarkdown.com).
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
          destination: "/index.md",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          { key: "Vary", value: "Accept" },
          { key: "Link", value: '<https://me.devshipit.com/index.md>; rel="alternate"; type="text/markdown", <https://me.devshipit.com/llms.txt>; rel="describedby"' },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

const cloudflareConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default cloudflare ? cloudflareConfig : serverConfig;
