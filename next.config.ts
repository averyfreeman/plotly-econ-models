import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Keep Next's generated client entries small enough for Webpack's disk cache.
    optimizePackageImports: ["@chakra-ui/react"],
  },
};

export default nextConfig;
