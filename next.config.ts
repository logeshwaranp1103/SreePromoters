import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
  },
  async rewrites() {
    return [
      {
        source: "/hero_images/:path*",
        destination: "/images/banners/:path*",
      },
      {
        source: "/images/about-icons/:path*",
        destination: "/images/icons/:path*",
      },
    ];
  },
};

export default nextConfig;
