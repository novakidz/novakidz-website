import { expect, test } from "@playwright/test";

for (const locale of ["en", "id", "ar"] as const) {
  test(`Stage 9 offline guide is available on the ${locale} Learning Room`, async ({ page }) => {
    await page.goto(`/${locale}/play`);
    const section = page.getByRole("region", { name: /continue beyond the screen|lanjutkan di luar layar|لنواصل التعلّم بعيداً عن الشاشة/i });
    await expect(section).toBeVisible();
    await expect(section.locator("article")).toHaveCount(3);
    const guideButton = section.getByRole("button", { name: /see the offline idea|lihat kegiatan di luar layar|اعرض النشاط خارج الشاشة/i }).first();
    await expect(guideButton).toHaveAttribute("aria-controls", /^beyond-guide-/);
    await guideButton.click();
    await expect(section.getByText(/Before you begin|Sebelum mulai|قبل البدء/i).first()).toBeVisible();
    await expect(section.getByText(/Safety and supervision|Keamanan dan pendampingan|السلامة والإشراف/i).first()).toBeVisible();
    const guide = section.getByRole("region", { name: /For grown-ups|Untuk orang dewasa|إرشادات للكبار/i });
    await expect(guide).toHaveAttribute("lang", locale);
    await expect(guide).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    if (locale === "id") await expect(guide.getByText("Membayangkan Taman")).toBeVisible();
    if (locale === "ar") await expect(guide.getByText("لنتخيّل حديقة")).toBeVisible();
    const guide = section.getByRole("region", { name: /caregiver guide/i });
    await expect(guide).toHaveAttribute("lang", locale);
    await expect(guide).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    if (locale === "id") await expect(guide.getByText("Berburu Suara Kecil")).toBeVisible();
    if (locale === "ar") await expect(guide.getByText("رحلة البحث عن الأصوات الصغيرة")).toBeVisible();
    await expect(section.getByRole("region", { name: /caregiver guide/i })).toBeVisible();
    await expect(section.locator("ol li")).toHaveCount(4);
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
  await expect(guide.getByText("Membayangkan Taman")).toBeVisible();
});
