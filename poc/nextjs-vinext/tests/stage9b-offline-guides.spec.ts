import { expect, test } from "@playwright/test";

for (const locale of ["en", "id", "ar"] as const) {
  test(`Stage 9 offline guide is available on the ${locale} Learning Room`, async ({ page }) => {
    await page.goto(`/${locale}/play`);
    const section = page.getByRole("region", { name: /continue beyond the screen|lanjutkan di luar layar|لنواصل التعلّم بعيداً عن الشاشة/i });
    await expect(section).toBeVisible();
    await expect(section.locator("article")).toHaveCount(3);
    const guideButton = section.getByRole("button", { name: /see the offline idea|lihat kegiatan di luar layar|اعرض النشاط خارج الشاشة/i }).first();
    await expect(guideButton).toHaveAttribute("aria-controls", /^beyond-guide-/);
    const guideId = await guideButton.getAttribute("aria-controls");
    const guidePanel = section.locator(`#${guideId}`);
    await expect(guidePanel).toHaveCount(1);
    await expect(guidePanel).toBeHidden();
    await guideButton.click();
    await expect(guidePanel).toBeVisible();
    await expect(section.getByText(/Before you begin|Sebelum mulai|قبل البدء/i).first()).toBeVisible();
    await expect(section.getByText(/Safety and supervision|Keamanan dan pendampingan|السلامة والإشراف/i).first()).toBeVisible();
    const guide = section.getByRole("region", { name: /For grown-ups|Untuk orang dewasa|إرشادات للكبار/i });
    await expect(guide).toBeVisible();
    await expect(guide).toHaveAttribute("lang", locale);
    await expect(guide).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    if (locale === "id") await expect(section.getByRole("heading", { name: "Membayangkan Taman" })).toBeVisible();
    if (locale === "ar") await expect(section.getByRole("heading", { name: "لنتخيّل حديقة" })).toBeVisible();
    await expect(guide.locator("ol li")).toHaveCount(4);
    if (locale !== "en") {
      await expect(section.getByRole("note").filter({ hasText: /draft|draf|درافت|أولية|مراجعة/i })).toBeVisible();
    }
  });
}

test("Stage 9 guide can be closed without storing a child response", async ({ page }) => {
  await page.goto("/en/play");
  const section = page.getByRole("region", { name: "Continue beyond the screen" });
  const button = section.locator(".beyond-toggle").first();
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  const finish = section.getByRole("button", { name: "Finish for now" });
  await expect(finish).toBeVisible();
  await finish.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
});


test("caregiver guide follows the selected learning language", async ({ page }) => {
  await page.goto("/en/play");
  const language = page.locator(".learning-language-control select");
  await language.selectOption("id");
  const section = page.getByRole("region", { name: /Lanjutkan di luar layar/i });
  await expect(section).toBeVisible();
  await section.getByRole("button", { name: "Lihat kegiatan di luar layar" }).first().click();
  const guide = section.getByRole("region", { name: /Untuk orang dewasa/i });
  await expect(guide).toHaveAttribute("lang", "id");
  await expect(section.getByRole("heading", { name: "Membayangkan Taman" })).toBeVisible();
});

test("offline guide controls are keyboard operable and expose expanded state", async ({ page }) => {
  await page.goto("/en/play");
  const section = page.getByRole("region", { name: "Continue beyond the screen" });
  const toggle = section.locator(".beyond-toggle").first();
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(section.getByRole("region", { name: /For grown-ups/i })).toBeVisible();
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("offline guide layout does not create horizontal page overflow at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const locale of ["en", "id", "ar"] as const) {
    await page.goto(`/${locale}/play`);
    const section = page.locator(".beyond-screen");
    await expect(section).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
    }));
    expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport);
  }
});
