import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Outputs a static site, with an HTML file for each page
  distDir: "build", // Changes the build output directory to `build`
};

export default nextConfig;
