import { defineConfig } from "@playwright/test";

/**
 * End-to-end tests against the production build running on the local
 * Cloudflare Workers runtime. Uses an installed Edge/Chrome (no download):
 * set PW_CHANNEL=chrome, or "chromium" after `npx playwright install chromium`.
 */
const baseURL = process.env.E2E_BASE_URL ?? "http://127.0.0.1:8787";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 300_000,
  expect: { timeout: 20_000 },
  fullyParallel: true,
  workers: 2,
  reporter: [["list"]],
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL === "chromium" ? undefined : (process.env.PW_CHANNEL ?? "msedge"),
  },
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: "npx opennextjs-cloudflare preview --port 8787 --ip 127.0.0.1",
        url: `${baseURL}/robots.txt`,
        reuseExistingServer: true,
        timeout: 600_000,
      },
});
