import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

if (existsSync("apps/site/.env")) process.loadEnvFile("apps/site/.env");
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const sitePort = Number(process.env.E2E_SITE_PORT ?? 4322);
const studioPort = Number(process.env.E2E_STUDIO_PORT ?? 3334);
const siteURL = `http://localhost:${sitePort}`;
const studioURL = `http://localhost:${studioPort}`;

process.env.E2E_STUDIO_URL = studioURL;

export default defineConfig({
  testDir: "./e2e",
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: siteURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: [
    {
      command: `bunx --cwd apps/site astro dev --port ${sitePort}`,
      url: siteURL,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: `SANITY_STUDIO_PREVIEW_URL=${siteURL} bunx --cwd apps/admin sanity dev --port ${studioPort}`,
      url: studioURL,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
  ],
});
