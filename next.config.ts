import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/discord",
        destination: "/",
        permanent: false,
      },
      {
        source: "/discord/:path*",
        destination: "/",
        permanent: false,
      },
      {
        source: "/community",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
