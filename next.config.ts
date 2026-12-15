import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  images: {
    qualities: [60, 75],
  },
};

initOpenNextCloudflareForDev();

export default nextConfig;
