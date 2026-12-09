import { expect, test } from "@playwright/test";

for (const locale of ["en", "id", "ar"] as const) {
  test(`Stage 9 offline guide is available on the ${locale} Learning Room`, async ({ page }) => {
    await page.goto(`/${locale}/play`);
    const section = page.getByRole("region", { name: /continue beyond the screen|lanjutkan di luar layar|لنواصل التعلّم بعيداً عن الشاشة/i });
    await expect(section).toBeVisible();
    await expect(section.locator("article")).toHaveCount(3);
    const guideButton = section.getByRole("button", { name: /see the offline idea|lihat kegiatan di luar layar|اعرض النشاط خارج الشاشة/i }).first();
    await expect(guideButton).toHaveAttribute("aria-controls", /^beyond-guide-/);\n    await guideButton.click();
    await expect(section.getByText(/Before you begin|Sebelum mulai|قبل البدء/i).first()).toBeVisible();
    await expect(section.getByText(/Safety and supervision|Keamanan dan pendampingan|السلامة والإشراف/i).first()).toBeVisible();\n    await expect(section.getByRole("region", { name: /caregiver guide/i })).toBeVisible();
    await expect(section.locator("ol li")).toHaveCount(4);\n    if (locale !== "en") await expect(section.getByRole("note").filter({ hasText: /English|bahasa Inggris|باللغة الإنجليزية/i })).toBeVisible();
  });
}

test("Stage 9 guide can be closed without storing a child response", async ({ page }) => {
  await page.goto("/en/play");
  const section = page.getByRole("region", { name: "Continue beyond the screen" });
  // Use a stable selector: the accessible label changes from "See the offline idea" to "Close guide".
  const button = section.locator(".beyond-toggle").first();
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");\n  await button.click();\n  const finish = section.getByRole("button", { name: "Finish for now" });\n  await expect(finish).toBeVisible();\n  await finish.click();\n  await expect(button).toHaveAttribute("aria-expanded", "false");
});
