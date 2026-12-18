// TEST ONLY. Every activity in every language must work from static files alone:
// no 4xx/5xx responses, no API or server-function requests, no outside hosts.
import { expect, test } from "@playwright/test";

const bands = { "2-3": ["sound"], "3-4": ["count", "kindness"], "4-5": ["garden", "seed", "kindness"] } as const;

for (const locale of ["en", "id", "ar"] as const) {
  test(`all five activities open from static files only in ${locale}`, async ({ page }) => {
    const problems: string[] = [];
    page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
    page.on("request", (r) => {
      const u = new URL(r.url());
      if (u.hostname !== "127.0.0.1") problems.push(`outside host ${r.url()}`);
      if (u.pathname.startsWith("/api/") || r.method() !== "GET") problems.push(`server call ${r.method()} ${r.url()}`);
    });
    page.on("pageerror", (e) => problems.push(`page error ${e.message}`));
    await page.goto("/en/play");
    if (locale !== "en") await page.getByLabel("Learning language").selectOption(locale);
    const seen = new Set<string>();
    for (const [band, activities] of Object.entries(bands)) {
      const settingsOpen = await page.locator(".age-settings").evaluate((el) => (el as HTMLDetailsElement).open);
      if (!settingsOpen) await page.locator(".age-settings > summary").click();
      await page.getByLabel("Child's age group").selectOption(band);
      for (const activity of activities) {
        await page.locator(`.activity-picker button[data-activity="${activity}"]`).click();
        await expect(page.locator(`[data-zone="child"][data-activity-zone="${activity}"]`)).toBeVisible();
        seen.add(activity);
      }
    }
    expect([...seen].sort()).toEqual(["count", "garden", "kindness", "seed", "sound"]);
    for (const path of [`/${locale}/play`, `/${locale}/parents`, `/${locale}/platform`]) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
    }
    // No visible link leads to the unpublished Admin page (hidden by the preview-only CSS rule).
    for (const path of [`/${locale}/play`, `/${locale}/parents`, `/${locale}/platform`]) {
      await page.goto(path);
      await expect(page.locator('a[href$="/admin"]:visible'), `${path} admin links`).toHaveCount(0);
    }
    // Excluded routes are really absent.
    for (const path of [`/${locale}/admin`, "/runtime-check", "/streaming", "/vinext-client-entry-manifest.json"]) {
      const response = await page.request.get(path);
      expect(response.status(), path).toBe(404);
    }
    expect(problems).toEqual([]);
  });
}
