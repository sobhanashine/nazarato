import type { NextConfig } from "next";
import reviewed from "./lib/indexable.json";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const projectRoot = dirname(fileURLToPath(import.meta.url));

function wpImagePattern() {
  const raw = process.env.WP_API_URL;
  if (!raw) return [];
  try {
    const url = new URL(raw);
    return [
      {
        protocol: url.protocol.replace(":", "") as "http" | "https",
        hostname: url.hostname,
        pathname: "/wp-content/uploads/**",
      },
    ];
  } catch {
    return [];
  }
}

// Exact paths only. A draft child or a similar slug must still receive noindex.
const publicPaths = reviewed.filter(path => path !== "/" && (!process.env.WP_API_URL || !path.startsWith("/blog")))
  .map(path => {
    if (!/^\/[a-z0-9/-]+$/.test(path)) throw new Error("Invalid reviewed path: " + path);
    return path.slice(1);
  }).join("|");

const nextConfig: NextConfig = {
  async redirects() {
    // OpenNext left the literal /:path* in the destination on root requests.
    const aliases = ["www.nazarato.ir", "nazarato.sobhan-ashineh1.workers.dev"];
    return [
      // Repair cached 308 destinations from the old alias rule.
      { source: "/\\:path\\*", destination: "https://nazarato.ir/", permanent: true },
      ...aliases.flatMap(host => {
        const has = [{ type: "host" as const, value: host.replaceAll(".", "\\.") }];
        return [
          { source: "/", has, destination: "https://nazarato.ir/", permanent: true },
          { source: "/:path+", has, destination: "https://nazarato.ir/:path+", permanent: true },
        ];
      }),
    ];
  },
  turbopack: {
    root: projectRoot,
  },
  outputFileTracingExcludes: {
    "/*": ["./data/private/**/*"],
  },
  images: {
    remotePatterns: wpImagePattern(),
  },
  async headers() {
    return [
      {
        source: `/:path((?!(?:${publicPaths})$).+)`,
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
};

export default nextConfig;
