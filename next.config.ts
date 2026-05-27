import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow using both localhost and 127.0.0.1 in dev without triggering cross-origin dev warnings
  allowedDevOrigins: ["http://localhost:3000", "http://127.0.0.1:3000"],
  experimental: {
    nodeMiddleware: true,
  },
};

export default nextConfig;
