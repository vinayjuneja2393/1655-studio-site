import type { NextConfig } from "next";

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
  // AI Labs is hidden. Old links to it and to its tools go to the home page.
  async redirects() {
    return [{ source: "/labs/:path*", destination: "/", permanent: true }];
  },
};

export default nextConfig;
