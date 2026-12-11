import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const openNextConfig = defineCloudflareConfig();

const config = {
  ...openNextConfig,
  buildCommand: "npm run next:build",
};

export default config;
