// BETA ONLY. Smoke tests against the exact Pages build output.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: ["beta-smoke.spec.ts"],
  fullyParallel: false,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:4173", trace: "retain-on-failure" },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "phone-chromium", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `node serve.mjs ${process.env.EXPORT_DIR} 4173`,
    url: "http://127.0.0.1:4173/en/play",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
