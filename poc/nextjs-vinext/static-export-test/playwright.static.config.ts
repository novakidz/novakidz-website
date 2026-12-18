// TEST ONLY. Runs the existing child-first suite plus a no-server check against the static export.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "..",
  testMatch: ["tests/child-first-activities.spec.ts", "static-export-test/static-only.spec.ts"],
  fullyParallel: false,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:4173", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `node static-export-test/serve.mjs ${process.env.EXPORT_DIR} 4173`,
    url: "http://127.0.0.1:4173/en/play",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
