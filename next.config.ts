import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/logistics-mvp',
  images: { unoptimized: true },
};

export default nextConfig;
