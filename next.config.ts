import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Poll so Fast Refresh picks up edits reliably on Windows
  watchOptions: {
    pollIntervalMs: 1000,
  },
  images: {
    qualities: [60, 65, 70, 75],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1400],
    imageSizes: [48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2678400, // 31 days
    // VCO product photos (Reform Vital's own folder only)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qetoshtvhrmbxehxgvje.supabase.co",
        pathname: "/storage/v1/object/public/tenant-assets/a04fc6e8-0834-4a47-9c38-f89349d0cd23/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/portal",
        destination: "https://patient.reformvital.com",
        permanent: false,
      },
      {
        source: "/ai-coach",
        destination: "/",
        permanent: false,
      },
    ];
  },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
