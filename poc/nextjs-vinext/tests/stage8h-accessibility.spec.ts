import { expect, test } from "@playwright/test";

test("activity availability follows the selected parent age band", async ({ page }) => {
  await page.goto("/en/play");
  await page.locator(".age-settings > summary").click();
  const age = page.getByLabel("Child's age group");

  await age.selectOption("2-3");
  await expect(page.getByRole("button", { name: "The Little Sound Hunt" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Count the Fruit" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Imagine a Garden" })).toHaveCount(0);

  await age.selectOption("3-4");
  await expect(page.getByRole("button", { name: "Count the Fruit" })).toBeVisible();
  await expect(page.getByRole("button", { name: "A Kindness Moment" })).toBeVisible();
  await expect(page.getByRole("button", { name: "From Seed to Plant" })).toHaveCount(0);

  await age.selectOption("4-5");
  await expect(page.getByRole("button", { name: "Imagine a Garden" })).toBeVisible();
  await expect(page.getByRole("button", { name: "From Seed to Plant" })).toBeVisible();
  await expect(page.getByRole("button", { name: "A Kindness Moment" })).toBeVisible();
});

test("garden choices are keyboard-operable and announced without an answer judgement", async ({ page }) => {
  await page.goto("/en/play");
  await page.getByRole("button", { name: "Imagine a Garden" }).press("Enter");

  const choices = page.getByRole("group", { name: "What might you like in your garden? Choose as many as you like, or just look." });
  await expect(choices).toBeVisible();

  const flower = choices.getByRole("button", { name: /Flower/ });
  const tree = choices.getByRole("button", { name: /Tree/ });
  await flower.press("Enter");
  await expect(flower).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toContainText("Flower");

  await tree.press("Enter");
  await expect(page.getByRole("status")).toContainText("Tree");
  await expect(page.getByRole("status")).toContainText("Flower");

  await flower.press("Enter");
  await expect(page.getByRole("status")).not.toContainText("Flower");

  await page.getByRole("button", { name: "Start again" }).press("Enter");
  await expect(page.getByRole("status")).toContainText("Your garden can be anything you imagine.");
});

test("counting uses one-to-one apple selection before asking for the total", async ({ page }) => {
  await page.goto("/en/play");
  await page.locator(".age-settings > summary").click();
  await page.getByLabel("Child's age group").selectOption("3-4");
  await page.getByRole("button", { name: "Count the Fruit" }).press("Enter");

  const apples = page.getByRole("group", { name: "Touch each apple once while counting together." });
  await apples.getByRole("button", { name: "Apple 1" }).press("Enter");
  await apples.getByRole("button", { name: "Apple 2" }).press("Enter");
  await apples.getByRole("button", { name: "Apple 3" }).press("Enter");
  await expect(page.getByText("Apples counted: 3 / 3")).toBeVisible();
  await expect(page.getByRole("heading", { name: "How many apples did we count?" })).toBeVisible();

  await page.getByRole("button", { name: "3", exact: true }).press("Enter");
  await expect(page.getByRole("status").last()).toHaveText("We counted three apples together!");
  
  await page.getByRole("button", { name: "2", exact: true }).press("Enter");
  await expect(page.getByRole("status").last()).toHaveText("Let's touch each apple once and count together again.");
  await page.getByRole("button", { name: "Count the apples again" }).press("Enter");
  await expect(page.getByText("Apples counted: 0 / 3")).toBeVisible();
  await expect(page.getByRole("heading", { name: "How many apples did we count?" })).toHaveCount(0);
});

test("seed activity is a controllable still-picture sequence with explicit safety guidance", async ({ page }) => {
  await page.goto("/en/play");
  await page.getByRole("button", { name: "From Seed to Plant" }).click();
  // Written stage text and safety guidance now live in the grown-up zone (child screens are picture-first).
  await page.locator('[data-zone="grown-up"] > summary').click();

  await expect(page.getByText("A seed contains the beginning of a new plant.")).toBeVisible();
  await expect(page.getByText(/Do not handle loose seeds or small parts/)).toBeVisible();
  await page.getByRole("button", { name: "Next picture" }).click();
  await expect(page.getByText("As the seed starts to grow, a small root can appear first.")).toBeVisible();
  await expect(page.getByText(/This is a still-picture activity, not a video/)).toBeVisible();
});

test("kindness activity accepts multiple feelings and non-prescriptive responses", async ({ page }) => {
  await page.goto("/en/play");
  await page.getByRole("button", { name: "A Kindness Moment" }).press("Enter");

  const feelings = page.getByRole("group", { name: "How might the friend feel? There can be more than one answer." });
  const sad = feelings.getByRole("button", { name: "Sad" });
  const surprised = feelings.getByRole("button", { name: "Surprised" });
  await sad.press("Enter");
  await surprised.press("Enter");
  await expect(sad).toHaveAttribute("aria-pressed", "true");
  await expect(surprised).toHaveAttribute("aria-pressed", "true");

  const actions = page.getByRole("group", { name: "What could someone do? You do not have to fix the problem." });
  await actions.getByRole("button", { name: "I'm not sure" }).press("Enter");
  await expect(page.getByRole("status")).toContainText("A trusted grown-up can help too.");
});

test("activity controls retain comfortable touch targets on a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/play");
  await page.locator(".age-settings > summary").click();
  await page.getByLabel("Child's age group").selectOption("3-4");
  await page.getByRole("button", { name: "Count the Fruit" }).click();

  const controls = page.locator(".activity-picker button, .activity-choices button, .activity-reset, .count-apple");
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



test("sound hunt is caregiver-led and does not record or embed media", async ({ page }) => {
  await page.goto("/en/play");
  await page.locator(".age-settings > summary").click();
  await page.getByLabel("Child's age group").selectOption("2-3");
  await page.getByRole("button", { name: "The Little Sound Hunt" }).click();
  // Caregiver guidance (including the caregiver-made-sound alternative) is in the grown-up zone.
  await page.locator('[data-zone="grown-up"] > summary').click();

  await expect(page.getByText(/A grown-up can gently make a bird sound/)).toBeVisible();
  await page.getByRole("button", { name: "Bird" }).press("Enter");
  await expect(page.getByRole("status")).toContainText("You found the bird.");
  await expect(page.getByText(/Nothing is recorded or uploaded/)).toBeVisible();
  await expect(page.locator("audio, video")).toHaveCount(0);
});

test("Indonesian learning language is applied to guided activities", async ({ page }) => {
  await page.goto("/en/play");
  await page.getByLabel("Learning language").selectOption("id");

  const activity = page.locator(".activity-explorer");
  await expect(activity).toHaveAttribute("lang", "id");
  await expect(activity).toHaveAttribute("dir", "ltr");
  await expect(page.getByRole("button", { name: "Bayangkan Taman" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Penemuan kecil" })).toBeVisible();
});

test("learning-language selection also localizes guided activities and direction", async ({ page }) => {
  await page.goto("/en/play");
  await page.getByLabel("Learning language").selectOption("ar");

  const activity = page.locator(".activity-explorer");
  await expect(activity).toHaveAttribute("lang", "ar");
  await expect(activity).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("button", { name: "تخيّل حديقة" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "اكتشافات صغيرة" })).toBeVisible();
});

test("Arabic activity groups retain RTL semantics and translated feedback", async ({ page }) => {
  await page.goto("/ar/play");
  const activity = page.locator(".activity-explorer");
  await expect(activity).toHaveAttribute("lang", "ar");
  await expect(activity).toHaveAttribute("dir", "rtl");

  await page.getByRole("button", { name: "تخيّل حديقة" }).click();
  const choices = page.getByRole("group", { name: "ماذا تحب أن يكون في حديقتك؟ اختر ما تشاء أو اكتفِ بالمشاهدة." });
  await choices.getByRole("button", { name: /زهرة/ }).press("Enter");
  await expect(page.getByRole("status")).toContainText("في حديقتك");
  await expect(page.getByRole("status")).toContainText("زهرة");
});


test("age selector offers only the three supported bands in every locale", async ({ page }) => {
  const locales = [
    { route: "en", label: "Child's age group" },
    { route: "id", label: "Kelompok usia anak" },
    { route: "ar", label: "الفئة العمرية للطفل" },
  ] as const;

  for (const locale of locales) {
    await page.goto(`/${locale.route}/play`);
    await page.locator(".age-settings > summary").click();
    const age = page.getByLabel(locale.label);
    await expect(age).toBeVisible();

    const options = await age.locator("option").evaluateAll((elements) =>
      elements.map((element) => ({
        value: (element as HTMLOptionElement).value,
        label: element.textContent?.trim() ?? "",
      }))
    );
    expect(options.map((option) => option.value)).toEqual(["2-3", "3-4", "4-5"]);
    expect(options.map((option) => option.label).join(" ")).not.toMatch(/reviewed|approved/i);

    if (locale.route === "ar") {
      await expect(page.locator(".locale-frame")).toHaveAttribute("dir", "rtl");
      await age.selectOption("2-3");
      await expect(page.locator("#learning-tiles")).toHaveAttribute("dir", "rtl");
    }
  }
});

test("parent-facing prompts clearly state that they are not identity verification in every locale", async ({ page }) => {
  const locales = [
    {
      route: "en",
      ageNote: "This preview setting is not identity verification and is not saved to a child profile.",
      parentNote: "This is a simple navigation prompt, not identity verification.",
    },
    {
      route: "id",
      ageNote: "Pengaturan pratinjau ini bukan verifikasi identitas orang tua dan tidak disimpan ke profil anak.",
      parentNote: "Ini hanya pengingat navigasi, bukan verifikasi identitas.",
    },
    {
      route: "ar",
      ageNote: "هذا إعداد تجريبي، وليس تحققاً من هوية الوالدين، ولا يُحفظ في ملف للطفل.",
      parentNote: "هذا تنبيه بسيط للتنقل، وليس تحققاً من الهوية.",
    },
  ] as const;

  for (const locale of locales) {
    await page.goto(`/${locale.route}/play`);
    await page.locator(".age-settings > summary").click();
    await expect(page.locator(".age-settings-panel p")).toHaveText(locale.ageNote);

    await page.goto(`/${locale.route}/parents`);
    await expect(page.locator(".grown-up-note")).toHaveText(locale.parentNote);
  }
});
