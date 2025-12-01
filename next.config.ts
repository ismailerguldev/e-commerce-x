import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images:{
    remotePatterns: [new URL('https://picsum.photos/1000')]
  }
};

export default nextConfig;
