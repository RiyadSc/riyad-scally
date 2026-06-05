import type { NextConfig } from "next";
import path from "path";

/**
 * This project lives on ~/Desktop next to many other repos (each with its own
 * package-lock.json). Without pinning the root, Next/Turbopack can treat Desktop
 * as the workspace, watch sibling folders, and exhaust RAM on first load.
 */
const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/.next/**",
          // Sibling repos on Desktop: glob strings only (webpack rejects functions).
          path.join(projectRoot, "..", "**"),
        ],
      };
    }
    return config;
  },
};

export default nextConfig;
