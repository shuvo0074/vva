import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the DigitalOcean droplet.
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    // Pages that existed on the old WordPress site.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/sample-page", destination: "/", permanent: true },
      { source: "/hello-world", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
