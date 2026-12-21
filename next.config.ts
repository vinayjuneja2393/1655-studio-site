import type { NextConfig } from "next";
import { LABS } from "./app/links";

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async rewrites() {
    return LABS.flatMap((lab) => [
      { source: `/labs/${lab.slug}`, destination: `${lab.origin}/` },
      { source: `/labs/${lab.slug}/:path*`, destination: `${lab.origin}/:path*` },
    ]);
  },
};

export default nextConfig;
