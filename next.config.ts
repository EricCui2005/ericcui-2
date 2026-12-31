import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Research page was merged into Projects; keep old links working.
  async redirects() {
    return [{ source: "/research", destination: "/projects", permanent: true }];
  },
};

export default nextConfig;
