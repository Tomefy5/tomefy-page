import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import createMdxNext from "@next/mdx";

const withNextIntl = createNextIntlPlugin("./src/lib/i18n.ts");
const withMDX = createMdxNext();

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [375, 640, 750, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 128, 256],
  },
  experimental: {
    optimizePackageImports: ["next-intl", "@react-three/drei", "@react-three/fiber", "three"],
    scrollRestoration: true,
    inlineCss: true,
    mdxRs: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(withMDX(nextConfig));
