import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  outputDir: ".next/test-results",
  webServer: {
    command: "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3198",
    reuseExistingServer: !!process.env.LOCAL_SERVER,
    url: "http://127.0.0.1:3198",
  },
  use: {
    baseURL: "http://127.0.0.1:3198",
    channel: process.env.BROWSER_CHANNEL,
    viewport: { width: 390, height: 844 },
  },
});
