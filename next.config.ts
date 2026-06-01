import type { NextConfig } from "next";
import path from "path";

/**
 * Next walks up the tree for lockfiles. A lockfile in a parent directory (e.g.
 * ~/package-lock.json) makes it treat that folder as the monorepo root, so dev
 * tooling watches enormous trees and can exhaust RAM. Pin all roots here.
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
          // Never watch sibling/parent folders when workspace root is mis-detected.
          path.join(projectRoot, "..", "**"),
        ],
      };
    }
    return config;
  },
};

export default nextConfig;
