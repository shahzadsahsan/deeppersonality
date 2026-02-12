import type { NextConfig } from "next";

const isOfflineBuild = process.env.OFFLINE_BUILD === "1";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  output: isOfflineBuild ? "export" : undefined,
  trailingSlash: isOfflineBuild,
  images: {
    unoptimized: isOfflineBuild,
  },
};

export default nextConfig;
