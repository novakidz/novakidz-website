import { expect, test } from "@playwright/test";

test("Garden choices are keyboard-operable and announce the selected items by name", async ({ page }) => {
  await page.goto("/en/play");

  await page.getByRole("button", { name: "Imagine a garden" }).press("Enter");
  const choices = page.getByRole("group", { name: "Choose something to add to your garden." });
  await expect(choices).toBeVisible();

  const flower = choices.getByRole("button", { name: /Flower/ });
  const tree = choices.getByRole("button", { name: /Tree/ });
  await flower.press("Enter");
  await expect(flower).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toContainText("Flower — Lovely exploring!");

  await tree.press("Enter");
  await expect(page.getByRole("status")).toContainText("Flower, Tree — Lovely exploring!");

  await flower.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Tree — Lovely exploring!");

  await page.getByRole("button", { name: "Start this activity again" }).press("Enter");
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("activity response choices expose a labelled group and work from the keyboard", async ({ page }) => {
  await page.goto("/en/play");

  await page.getByRole("button", { name: "Count the fruit" }).press("Enter");
  const countChoices = page.getByRole("group", { name: "Find the group with 4 apples." });
  await expect(countChoices).toBeVisible();
  const fourApples = countChoices.locator("button").filter({ has: page.locator("strong", { hasText: "4" }) });
  await fourApples.press("Enter");
  await expect(fourApples).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toHaveText("Lovely exploring!");

  await page.getByRole("button", { name: "A kindness moment" }).press("Enter");
  const kindnessChoices = page.getByRole("group", { name: "A friend dropped their blocks. What could you do?" });
  await expect(kindnessChoices).toBeVisible();
  const unsure = kindnessChoices.getByRole("button", { name: /I'm not sure/ });
  await unsure.press("Enter");
  await expect(unsure).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toContainText("That's okay.");
});

test("activity controls retain comfortable touch target height on a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/play");
  await page.getByRole("button", { name: "Count the fruit" }).click();

  const controls = page.locator(".activity-picker button, .activity-choices button, .activity-reset");
  const sizes = await controls.evaluateAll((elements) =>
    elements.map((element) => {
      const rect = element.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    })
  );

  expect(sizes.length).toBeGreaterThan(0);
  for (const size of sizes) {
    expect(size.width).toBeGreaterThanOrEqual(44);
    expect(size.height).toBeGreaterThanOrEqual(44);
  }
});

test("Arabic activity choice groups retain RTL semantics and translated feedback", async ({ page }) => {
  await page.goto("/ar/play");
  const activity = page.locator(".activity-explorer");
  await expect(activity).toHaveAttribute("lang", "ar");
  await expect(activity).toHaveAttribute("dir", "rtl");

  await page.getByRole("button", { name: "تخيّل حديقة" }).click();
  const choices = page.getByRole("group", { name: "اختر شيئاً لتضيفه إلى حديقتك." });
  await expect(choices).toBeVisible();
  await choices.getByRole("button", { name: /زهرة/ }).press("Enter");
  await expect(page.getByRole("status")).toContainText("زهرة");
  await expect(page.getByRole("status")).toContainText("أحسنت الاستكشاف!");
});
