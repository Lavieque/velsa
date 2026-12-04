import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 only honours quality values listed here. 90 is for the project
    // screenshots, where text turns soft at the default 75; 95 is for the
    // orbit cards, which draw a screenshot small and then scale it up.
    qualities: [75, 90, 95],
  },
  experimental: {
    // Lets `next upgrade` apply security patch releases on its own. It was
    // set when 16.4.0 turned out to be affected by a published advisory.
    agentUpgrade: "security",
  },
};

export default withNextIntl(nextConfig);
