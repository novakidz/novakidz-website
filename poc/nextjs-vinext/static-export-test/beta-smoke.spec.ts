// BETA SMOKE TESTS (beta/id-en). Run against the exact Pages build output (public-site):
// English only, Play + Parents, no caregiver guides, home page card, privacy page.
import { expect, test } from "@playwright/test";

const bands = { "2-3": ["sound"], "3-4": ["count"], "4-5": ["garden", "seed"] } as const;

test("the four beta activities open in English from static files only", async ({ page }) => {
  const problems: string[] = [];
  page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
  page.on("request", (r) => {
    const u = new URL(r.url());
    if (u.hostname !== "127.0.0.1") problems.push(`outside host ${r.url()}`);
    if (u.pathname.startsWith("/api/") || r.method() !== "GET") problems.push(`server call ${r.method()} ${r.url()}`);
  });
  page.on("pageerror", (e) => problems.push(`page error ${e.message}`));
  await page.goto("/en/play");
  const seen = new Set<string>();
  for (const [band, activities] of Object.entries(bands)) {
    const open = await page.locator(".age-settings").evaluate((el) => (el as HTMLDetailsElement).open);
    if (!open) await page.locator(".age-settings > summary").click();
    await page.getByLabel("Child's age group").selectOption(band);
    for (const activity of activities) {
      await page.locator(`.activity-picker button[data-activity="${activity}"]`).click();
      await expect(page.locator(`[data-zone="child"][data-activity-zone="${activity}"]`)).toBeVisible();
      seen.add(activity);
    }
  }
  expect([...seen].sort()).toEqual(["count", "garden", "seed", "sound"]);
  await expect(page.locator('.activity-picker button[data-activity="kindness"]')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test("removed parts are really gone", async ({ page }) => {
  for (const path of ["/en/play"]) {
    await page.goto(path);
    await expect(page.locator(".beyond-screen"), `${path} caregiver guides`).toHaveCount(0);
    await expect(page.locator(".learning-tabs, .learning-tiles"), `${path} duplicate topic tiles`).toHaveCount(0);
    await expect(page.getByLabel("Learning language"), `${path} language selector`).toHaveCount(0);
    await expect(page.locator(".language-nav"), `${path} language nav`).toHaveCount(0);
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const h of hrefs) expect(h, `${path} link`).not.toMatch(/^\/(ar|id)\/|\/(admin|platform)$/);
    await expect(page.locator("a.home-link")).toHaveAttribute("href", "/");
    await expect(page.locator('footer a[href="/privacy"]'), `${path} privacy link`).toBeVisible();
    await expect(page.locator("body")).not.toContainText(/no (accounts, )?tracking/i);
  }
  for (const path of ["/en/parents", "/en/platform", "/en/admin", "/id/play", "/ar/play", "/runtime-check", "/streaming"]) {
    expect((await page.request.get(path)).status(), path).toBe(404);
  }
});

test("home page card and privacy page work", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#entry-play");
  await expect(card).toBeVisible();
  await expect(card).toHaveAttribute("href", "/en/play");
  await expect(card).toContainText("4 tap-and-listen activities");
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute("content", "gCISdXinZ6aVhVf_BPMAxuWRDuc01leDz6cUqUKNBMU");
  await card.click();
  await expect(page).toHaveURL(/\/en\/play$/);
  await page.goto("/");
  await page.locator('footer a[href="/privacy"], a[href="/privacy"]').first().click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.locator("h1")).toHaveText("Privacy");
  for (const text of ["novakidz55@gmail.com", "YouTube", "Cloudflare", "Google Fonts", "local storage"]) {
    await expect(page.locator("main")).toContainText(text);
  }
});
