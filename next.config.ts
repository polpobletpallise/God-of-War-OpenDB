import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production"

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // GitHub Pages
  output: "export",
  reactStrictMode: true,
  basePath: isProduction ? "/God-of-War-OpenDB" : ""
};

export default nextConfig;
