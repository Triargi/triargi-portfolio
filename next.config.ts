import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/on-stack", destination: "/work", permanent: true },
      { source: "/beyond-code", destination: "/story", permanent: true },
      { source: "/partnerships", destination: "/services", permanent: true },
      { source: "/calendar", destination: "/stack", permanent: true },
      { source: "/store", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
