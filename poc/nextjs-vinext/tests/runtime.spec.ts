import { expect, test } from "@playwright/test";
import { ACTIVITY_TEMPLATES, LEARNING_OBJECTIVES, LEARNING_PILLARS, validateLearningCatalogue } from "../lib/learning-catalogue";
test("App Router server-rendered page and client hydration",async({page})=>{await page.goto("/runtime-check");await expect(page.getByRole("heading",{name:"Platform foundation test"})).toBeVisible();await expect(page.getByText("This timestamp was rendered by the server component:")).toBeVisible();const button=page.getByRole("button",{name:"Test client interaction"});await expect(page.getByText("Button interaction count: 0")).toBeVisible();await button.click();await expect(page.getByText("Button interaction count: 1")).toBeVisible();});
test("product homepage opens the NovaKidz platform instead of the engineering test screen",async({page})=>{
  await page.goto("/");
  await expect(page).toHaveURL(/\/en\/platform$/);
  await expect(page.getByRole("heading",{name:"A little world of big discoveries."})).toBeVisible();
});
test("API health route returns the synthetic health payload",async({request})=>{const response=await request.get("/api/health");expect(response.ok()).toBeTruthy();expect(await response.json()).toMatchObject({ok:true,app:"novakidz-platform-poc",purpose:"runtime-validation",data:"synthetic-only"});});
test("streaming route resolves its Suspense boundary",async({page})=>{await page.goto("/streaming");await expect(page.getByRole("heading",{name:"Streaming SSR check"})).toBeVisible();await expect(page.getByTestId("streamed-content")).toBeVisible();});
test("streaming response includes fallback and completed server content",async()=>{const response=await fetch("http://127.0.0.1:3000/streaming");expect(response.ok).toBeTruthy();const html=await response.text();expect(html).toContain("Loading streamed server content");expect(html).toContain("Delayed server content rendered successfully");});
test("platform overview links to the three separated environments",async({page})=>{await page.goto("/platform");await expect(page.getByRole("heading",{name:"A little world of big discoveries."})).toBeVisible();await expect(page.getByRole("link",{name:/Explore/})).toHaveCount(3);});
test("child play environment provides the migrated interactive Learning Room",async({page})=>{
  await page.goto("/en/play");
  await expect(page.getByRole("heading",{name:"What shall we discover today?"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Learning room"})).toBeVisible();
  await expect(page.getByRole("tab",{name:"ABC"})).toHaveAttribute("aria-selected","true");
  await expect(page.locator("#learning-tiles button")).toHaveCount(6);
  await expect(page.getByText("Letter set 1 / 5")).toBeVisible();
  await page.getByRole("button",{name:"Next"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(6);
  await expect(page.locator("#learning-tiles button").first()).toContainText("G");
  await page.getByRole("button",{name:"Previous"}).click();
  await expect(page.locator("#learning-tiles button").first()).toContainText("A");
  await page.locator("#learning-tiles button").first().click();
  await expect(page.getByText("You explored: Apple")).toBeVisible();
  await page.getByRole("tab",{name:"123"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(10);
  await expect(page.locator(".learning-number-count").last().locator("i")).toHaveCount(10);
  await expect(page.locator(".learning-number-count").last()).toBeVisible();
  await page.getByRole("tab",{name:"Colours"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(8);
  await page.getByRole("tab",{name:"Animals"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(12);
  await page.getByRole("tab",{name:"Shapes"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(8);
});
test("learning language can change independently of the interface language",async({page})=>{
  await page.goto("/ar/play");
  await expect(page.locator(".locale-frame")).toHaveAttribute("dir","rtl");
  const learningTiles=page.locator("#learning-tiles");
  await expect(learningTiles).toHaveAttribute("lang","ar");
  await page.getByLabel("لغة التعلّم").selectOption("en");
  await expect(learningTiles).toHaveAttribute("lang","en");
  await expect(learningTiles).toHaveAttribute("dir","ltr");
  await expect(page.locator("#learning-tiles button").first()).toContainText("A");
  await expect(page.locator(".locale-frame")).toHaveAttribute("dir","rtl");
});
test("Learning Room tabs and content are localised in all three interface languages",async({page})=>{
  await page.goto("/ar/play");
  await expect(page.getByRole("tab",{name:"أ ب ت"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"غرفة التعلّم"})).toBeVisible();
  await page.goto("/id/play");
  await expect(page.getByRole("tab",{name:"Warna"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Ruang Belajar"})).toBeVisible();
});
test("Parents navigation opens the Parents page from the Play environment",async({page})=>{await page.goto("/en/play");await page.getByRole("link",{name:"Parents"}).click();await expect(page).toHaveURL(/\/en\/parents$/);await expect(page.getByRole("heading",{name:"A clearer view of their learning journey."})).toBeVisible();});
test("parent environment asks for grown-up confirmation before showing family sections",async({page})=>{await page.goto("/parents");await expect(page).toHaveURL(/\/en\/parents$/);await expect(page.getByRole("heading",{name:"A clearer view of their learning journey."})).toBeVisible();const gate=page.locator("details.grown-up-gate");await expect(gate.locator("summary")).toContainText("A grown-up space");await expect(page.getByRole("heading",{name:"Family profiles"})).toHaveCount(0);await gate.locator("summary").click();await expect(page.getByRole("heading",{name:"Planned: Family profiles"})).toBeVisible();await expect(page.getByText(/No sign-in, family records/)).toBeVisible();await page.goto("/admin");await expect(page.getByRole("heading",{name:"Quality learning starts behind the scenes."})).toBeVisible();await expect(page.getByText(/no staff authentication/)).toBeVisible();});
for(const locale of ["en","ar","id"] as const){test(`locale ${locale} renders platform with correct language direction`,async({page})=>{await page.goto(`/${locale}/platform`);const frame=page.locator(".locale-frame");await expect(frame).toHaveAttribute("lang",locale);await expect(frame).toHaveAttribute("dir",locale==="ar"?"rtl":"ltr");await expect(page.locator("html")).toHaveAttribute("lang",locale);await expect(page.locator("html")).toHaveAttribute("dir",locale==="ar"?"rtl":"ltr");await expect(page.getByRole("navigation").last().getByRole("link")).toHaveCount(3);await expect(page.getByRole("heading",{level:1})).toBeVisible();});}
test("Arabic interface is RTL and links remain localised",async({page})=>{await page.goto("/ar/play");await expect(page.locator(".locale-frame")).toHaveAttribute("dir","rtl");await expect(page.getByRole("link",{name:"الأهل"})).toHaveAttribute("href","/ar/parents");await expect(page.getByRole("heading",{name:"ماذا نكتشف اليوم؟"})).toBeVisible();});
test("language switch preserves the current environment",async({page})=>{await page.goto("/id/parents");await page.getByRole("navigation",{name:"Bahasa"}).getByRole("link",{name:"AR"}).click();await expect(page).toHaveURL(/\/ar\/parents$/);await expect(page.locator(".locale-frame")).toHaveAttribute("dir","rtl");});
test("unknown locale and environment return not found",async({request})=>{expect((await request.get("/fr/platform")).status()).toBe(404);expect((await request.get("/en/unknown")).status()).toBe(404);});

test("Shapes topic shows one set of eight learning cards without a duplicate activity",async({page})=>{
  await page.goto("/en/play");
  await page.getByRole("tab",{name:"Shapes"}).click();
  await expect(page.getByRole("heading",{name:"Shape explorer"})).toHaveCount(0);
  await expect(page.locator("#learning-tiles button")).toHaveCount(8);
  await expect(page.locator("#learning-tiles")).toContainText("Circle");
  await expect(page.locator("#learning-tiles")).toContainText("Oval");
});
test("shape learning cards are localised in Arabic and Indonesian",async({page})=>{
  await page.goto("/ar/play");
  await page.getByRole("tab",{name:"الأشكال"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(8);
  await expect(page.locator("#learning-tiles")).toContainText("دائرة");
  await page.goto("/id/play");
  await page.getByRole("tab",{name:"Bentuk"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(8);
  await expect(page.locator("#learning-tiles")).toContainText("Lingkaran");
});

test("mobile Learning Room keeps all five topic tabs visible without horizontal scrolling",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/en/play");
  const tabs=page.locator(".learning-tabs");
  await expect(tabs.getByRole("tab")).toHaveCount(5);
  await expect(tabs.getByRole("tab",{name:"Shapes"})).toBeVisible();
  const dimensions=await tabs.evaluate(el=>({scrollWidth:el.scrollWidth,clientWidth:el.clientWidth}));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  await tabs.getByRole("tab",{name:"Shapes"}).click();
  await expect(page.locator("#learning-tiles button")).toHaveCount(8);
  await expect(page.getByRole("heading",{name:"Shape explorer"})).toHaveCount(0);
});

test("Stage 8 catalogue has five pillars, measurable draft objectives and reusable activity templates",async()=>{
  const validation=validateLearningCatalogue();
  expect(validation).toEqual({valid:true,errors:[]});
  expect(LEARNING_PILLARS).toHaveLength(5);
  expect(LEARNING_OBJECTIVES).toHaveLength(15);
  expect(ACTIVITY_TEMPLATES).toHaveLength(7);
  for(const pillar of LEARNING_PILLARS){
    const objectives=LEARNING_OBJECTIVES.filter(item=>item.pillarId===pillar.id);
    expect(objectives).toHaveLength(3);
    for(const objective of objectives){
      expect(objective.id).toBeTruthy();
      expect(objective.statement.length).toBeGreaterThan(20);
      expect(objective.ageBands.length).toBeGreaterThan(0);
      expect(objective.observableEvidence.length).toBeGreaterThan(0);
      expect(objective.status).toBe("draft");
      expect(objective.translationStatus).toEqual({en:"draft",ar:"not-started",id:"not-started"});
    }
  }
});

import { DRAFT_ACTIVITIES, validateActivityLibrary } from "../lib/activity-library";

test("Stage 8B activity drafts cover all five pillars and validate the full content contract", async () => {
  const result = validateActivityLibrary();
  expect(result).toEqual({ valid: true, errors: [] });
  expect(DRAFT_ACTIVITIES).toHaveLength(10);
  expect(new Set(DRAFT_ACTIVITIES.map((activity) => activity.pillarId)).size).toBe(5);
  for (const pillar of ["language-literacy", "mathematics-logic", "creativity-expression", "science-discovery", "social-emotional"]) {
    expect(DRAFT_ACTIVITIES.filter((activity) => activity.pillarId === pillar)).toHaveLength(2);
  }
  const linkedObjectives = new Set(DRAFT_ACTIVITIES.flatMap((activity) => activity.objectiveIds));
  for (const objective of ["lang-story-01", "math-pattern-01", "creative-imagine-01", "science-material-01", "social-cooperate-01"]) {
    expect(linkedObjectives.has(objective)).toBe(true);
  }
  expect(DRAFT_ACTIVITIES.map((activity) => activity.kind)).toContain("listening-speaking");
  expect(DRAFT_ACTIVITIES.map((activity) => activity.kind)).toContain("parent-child-offline");
  const launchIds = new Set([
    "activity-sound-hunt-001",
    "activity-count-the-fruit-001",
    "activity-imagine-a-garden-001",
    "activity-seed-to-plant-001",
    "activity-kindness-cards-001",
  ]);
  for (const activity of DRAFT_ACTIVITIES) {
    expect(activity.version).toBeGreaterThanOrEqual(1);
    expect(activity.review).toEqual({ educational: "draft", language: "draft", safety: "draft", accessibility: "draft" });
    expect(activity.translations).toEqual(launchIds.has(activity.id)
      ? { en: "draft", ar: "draft", id: "draft" }
      : { en: "draft", ar: "not-started", id: "not-started" });
    expect(activity.accessibilityAlternatives.length).toBeGreaterThan(0);
    expect(Object.keys(activity.feedback).sort()).toEqual(["encouragement", "invitation", "scaffold"]);
    expect(Object.values(activity.feedback).every((message) => message.trim().length > 0)).toBe(true);
  }
  const pictureStory = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-story-picture-detective-001");
  expect(pictureStory?.storyContent?.pages).toHaveLength(3);
  expect(pictureStory?.storyContent?.conversationPrompts).toHaveLength(3);
  const pattern = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-pattern-parade-001");
  expect(pattern?.objectiveIds).toEqual(["math-pattern-01"]);
  expect(pattern?.childInstructions[0]).toContain("shapes");
  const materials = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-materials-detective-001");
  expect(materials?.audioGuidance).toContain("Never taste");
  const turns = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-taking-turns-together-001");
  expect(turns?.completionCriteria).toContain("joining is always optional");
});

test("first three pilot activity drafts use supportive feedback and clear non-coercive participation", () => {
  const count = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-count-the-fruit-001");
  const garden = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-imagine-a-garden-001");
  const kindness = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-kindness-cards-001");
  expect(count?.materials.join(" ")).toContain("Three large digital apple illustrations");
  expect(count?.interaction.description).toMatch(/dragging is not required/i);
  expect(garden?.successCriteria[0]).toContain("sharing is optional");
  expect(garden?.completionCriteria).toContain("not saved, uploaded or shared");
  expect(kindness?.successCriteria.join(" ")).toContain("choose not to answer");
  expect(kindness?.completionCriteria).toContain("not responsible for fixing");
  for (const activity of [count, garden, kindness]) {
    expect(activity?.feedback).not.toHaveProperty("incorrect");
    expect(activity?.feedback).not.toHaveProperty("correct");
  }
});


test("Stage 9 offline extension drafts are complete, safe-labelled and remain unpublished", () => {
  const pilotIds = [
    "activity-sound-hunt-001",
    "activity-count-the-fruit-001",
    "activity-imagine-a-garden-001",
    "activity-seed-to-plant-001",
    "activity-kindness-cards-001",
  ];
  const pilots = pilotIds.map((id) => DRAFT_ACTIVITIES.find((activity) => activity.id === id));
  expect(pilots.every(Boolean)).toBe(true);
  for (const activity of pilots) {
    expect(activity?.offlineExtension).toBeDefined();
    const extension = activity!.offlineExtension!;
    expect(extension.version).toBe(1);
    expect(extension.status).toBe("draft");
    expect(extension.estimatedMinutes).toBeGreaterThan(0);
    expect(extension.preparation.trim().length).toBeGreaterThan(0);
    expect(extension.noMaterialAlternative.trim().length).toBeGreaterThan(0);
    expect(extension.steps.length).toBeGreaterThanOrEqual(2);
    expect(extension.safetyNotes.length).toBeGreaterThan(0);
    expect(extension.inclusiveAlternatives.length).toBeGreaterThan(0);
    expect(extension.translations).toEqual({ en: "draft", ar: "draft", id: "draft" });
    expect(extension.review).toEqual({ educational: "draft", language: "draft", safety: "draft", accessibility: "draft" });
  }
  expect(validateActivityLibrary()).toEqual({ valid: true, errors: [] });
});

test("offline extension validator rejects incomplete content and premature publication", () => {
  const base = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-count-the-fruit-001");
  if (!base?.offlineExtension) throw new Error("Count the Fruit offline extension is missing");
  const incomplete = { ...base, offlineExtension: { ...base.offlineExtension, safetyNotes: [] } };
  expect(validateActivityLibrary([incomplete]).errors).toContain("Missing offline safety notes: activity-count-the-fruit-001");
  const premature = {
    ...base,
    offlineExtension: {
      ...base.offlineExtension,
      status: "published" as const,
      review: { ...base.offlineExtension.review, educational: "published" as const },
    },
  };
  expect(validateActivityLibrary([premature]).errors).toContain("Published offline extension has incomplete review or translations: activity-count-the-fruit-001");
});

test("activity validator rejects objective links outside the activity age bands", () => {
  const countActivity = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-count-the-fruit-001");
  if (!countActivity) throw new Error("Count the Fruit draft is missing");
  const mismatched = { ...countActivity, ageBands: ["2-3"] as ("2-3" | "3-4" | "4-5")[] };
  expect(validateActivityLibrary([mismatched]).errors).toContain("Objective age-band mismatch: activity-count-the-fruit-001 -> math-count-01");
});

test("activity validator rejects duplicate IDs, missing objective links and unsafe publication states", async () => {
  const duplicate = { ...DRAFT_ACTIVITIES[0], id: DRAFT_ACTIVITIES[1].id };
  expect(validateActivityLibrary([DRAFT_ACTIVITIES[0], DRAFT_ACTIVITIES[1], duplicate]).errors).toContain(`Duplicate activity ID: ${duplicate.id}`);
  const missingObjective = { ...DRAFT_ACTIVITIES[0], objectiveIds: ["unknown-objective"] };
  expect(validateActivityLibrary([missingObjective]).errors).toContain(`Invalid objective links: ${missingObjective.id}`);
  const prematurelyPublished = { ...DRAFT_ACTIVITIES[0], media: [{ assetId: "test-pending-image", mediaType: "image" as const, purpose: "test pending rights", rightsState: "pending" as const }], review: { ...DRAFT_ACTIVITIES[0].review, educational: "published" as const } };
  expect(validateActivityLibrary([prematurelyPublished]).errors).toContain(`Published activity has uncleared media: ${prematurelyPublished.id}`);
});

test("current activity explorer exposes the right activity for the selected age band", async ({ page }) => {
  await page.goto("/en/play");
  await page.locator(".age-settings > summary").click();
  await page.getByLabel("Child's age group").selectOption("2-3");
  await expect(page.getByRole("heading", { name: "Little discoveries" })).toBeVisible();
  await expect(page.getByRole("button", { name: "The Little Sound Hunt" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Count the Fruit" })).toHaveCount(0);
  await page.getByRole("button", { name: "Bird" }).click();
  await expect(page.getByRole("status")).toContainText("You found the bird.");
});

test("Stage 8B activity explorer is localised in Arabic and Indonesian",async({page})=>{
  await page.goto("/ar/play");
  await expect(page.getByRole("heading",{name:"اكتشافات صغيرة"})).toBeVisible();
  await page.goto("/id/play");
  await expect(page.getByRole("heading",{name:"Penemuan kecil"})).toBeVisible();
});

test("platform overview clearly distinguishes interactive and informational preview areas",async({page})=>{
  await page.goto("/platform");
  await expect(page.getByText("Interactive preview")).toBeVisible();
  await expect(page.getByText("Information only")).toBeVisible();
  await expect(page.getByText("Concept preview")).toBeVisible();
  await expect(page.getByText(/Parent accounts, child profiles, staff access and publishing are not enabled/)).toBeVisible();
});

test("kindness activity gives supportive guidance without shaming and reset wording is accurate",async({page})=>{
  await page.goto("/en/play");
  await page.getByRole("button",{name:"A Kindness Moment"}).click();
  await page.getByRole("button",{name:"Ask if they would like help"}).click();
  await expect(page.getByRole("status")).toContainText("That is one possibility.");
  await page.getByRole("button",{name:"Start again"}).click();
  await expect(page.getByRole("status")).toHaveCount(0);
  await page.getByRole("button",{name:"Ask if they would like help"}).click();
  await expect(page.getByRole("status")).toContainText("That is one possibility.");
});
test("kindness choices include a no-pressure response and avoid shaming language", async ({ page }) => {
  for (const localeCase of [
    { locale: "en", activity: "A Kindness Moment", unsure: "I'm not sure", laugh: "Laugh at them" },
    { locale: "id", activity: "Momen Kebaikan", unsure: "Belum tahu", laugh: "Menertawakannya" },
    { locale: "ar", activity: "لحظة لطف", unsure: "لست متأكداً", laugh: "اضحك عليه" },
  ] as const) {
    await page.goto(`/${localeCase.locale}/play`);
    await page.getByRole("button", { name: localeCase.activity }).click();
    const unsureChoice = localeCase.locale === "ar"
      ? page.getByRole("group", { name: /كيف قد يشعر الصديق/ }).getByRole("button", { name: localeCase.unsure, exact: true })
      : page.getByRole("button", { name: localeCase.unsure, exact: true });
    await expect(unsureChoice).toBeVisible();
    await expect(page.getByRole("button", { name: localeCase.laugh })).toHaveCount(0);
  }
});

test("kindness guidance is translated in Arabic and Indonesian",async({page})=>{
  await page.goto("/ar/play");
  await page.getByRole("button",{name:"لحظة لطف"}).click();
  await page.getByRole("button",{name:"اسأله إن كان يرغب في المساعدة"}).click();
  await expect(page.getByRole("status")).toContainText("هذا احتمال واحد");
  await page.goto("/id/play");
  await page.getByRole("button",{name:"Momen Kebaikan"}).click();
  await page.getByRole("button",{name:"Tanyakan apakah ia ingin dibantu"}).click();
  await expect(page.getByRole("status")).toContainText("Itu salah satu kemungkinan");
});

test("Arabic number cards use Arabic-Indic numerals and localised accessible labels",async({page})=>{
  await page.goto("/ar/play");
  await page.getByRole("tab",{name:"١٢٣"}).click();
  const first=page.locator("#learning-tiles button").first();
  await expect(first).toContainText("١");
  await expect(first.locator(".learning-number-count")).toHaveAttribute("aria-label","العدد ١");
  await expect(page.locator("#learning-tiles button").nth(1)).toContainText("٢");
});

test("learning topic tabs support arrow, Home and End keyboard navigation",async({page})=>{
  await page.goto("/en/play");
  const tabs=page.getByRole("tablist",{name:"Learning topics"});
  const abc=tabs.getByRole("tab",{name:"ABC"});
  await abc.focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.getByRole("tab",{name:"123"})).toBeFocused();
  await expect(tabs.getByRole("tab",{name:"123"})).toHaveAttribute("aria-selected","true");
  await page.keyboard.press("End");
  await expect(tabs.getByRole("tab",{name:"Shapes"})).toBeFocused();
  await page.keyboard.press("Home");
  await expect(abc).toBeFocused();
  await expect(abc).toHaveAttribute("aria-selected","true");
});
test("Arabic learning topic tabs follow RTL arrow direction",async({page})=>{
  await page.goto("/ar/play");
  const tabs=page.getByRole("tablist",{name:"موضوعات التعلّم"});
  const abc=tabs.getByRole("tab",{name:"أ ب ت"});
  await abc.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.getByRole("tab",{name:"١٢٣"})).toBeFocused();
  await expect(tabs.getByRole("tab",{name:"١٢٣"})).toHaveAttribute("aria-selected","true");
});


for (const item of [
  { locale: "en", count: "Count the Fruit", answer: "3", done: "We counted three apples together!" },
  { locale: "id", count: "Menghitung Buah", answer: "3", done: "Kita menghitung tiga apel bersama!" },
  { locale: "ar", count: "عدّ الفاكهة", answer: "٣", done: "لقد عددنا ثلاث تفاحات معاً!" },
] as const) {
  test("one-to-one counting flow in " + item.locale, async ({ page }) => {
    await page.goto("/" + item.locale + "/play");
    await page.locator(".age-settings > summary").click();
    const ageLabel = item.locale === "en" ? "Child's age group" : item.locale === "id" ? "Kelompok usia anak" : "الفئة العمرية للطفل";
    await page.getByLabel(ageLabel).selectOption("3-4");
    await page.getByRole("button", { name: item.count }).click();
    for (const n of [1, 2, 3]) {
      const apple = item.locale === "en" ? "Apple " + n : item.locale === "id" ? "Apel " + n : "تفاحة " + n;
      await page.getByRole("button", { name: apple }).click();
    }
    await page.getByRole("button", { name: item.answer, exact: true }).click();
    await expect(page.getByRole("status").last()).toContainText(item.done);
  });
}

for (const locale of ["en", "id", "ar"] as const) {
  test(`activity explorer fits a narrow mobile viewport in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto(`/${locale}/play`);
    const picker = page.locator(".activity-picker");
    await expect(picker.getByRole("button")).toHaveCount(3);
    const bounds = await picker.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      const buttons = [...el.querySelectorAll("button")].map((button) => {
        const buttonRect = button.getBoundingClientRect();
        return { left: buttonRect.left, right: buttonRect.right, height: buttonRect.height };
      });
      return { left: rect.left, right: rect.right, buttons };
    });
    expect(bounds.left).toBeGreaterThanOrEqual(0);
    expect(bounds.right).toBeLessThanOrEqual(320);
    for (const button of bounds.buttons) {
      expect(button.left).toBeGreaterThanOrEqual(bounds.left);
      expect(button.right).toBeLessThanOrEqual(bounds.right);
      expect(button.height).toBeGreaterThanOrEqual(44);
    }
    await picker.getByRole("button").nth(2).click();
    await expect(page.locator(".activity-stage h3")).toBeVisible();
  });
}


for (const item of [
  { locale: "en", activity: "From Seed to Plant", first: "A seed", next: "A root begins", nextButton: "Next picture" },
  { locale: "id", activity: "Dari Biji Menjadi Tanaman", first: "Sebuah biji", next: "Akar mulai tumbuh", nextButton: "Gambar berikutnya" },
  { locale: "ar", activity: "من بذرة إلى نبتة", first: "بذرة", next: "يبدأ الجذر", nextButton: "الصورة التالية" },
] as const) {
  test("seed picture sequence is navigable in " + item.locale, async ({ page }) => {
    await page.goto("/" + item.locale + "/play");
    await page.getByRole("button", { name: item.activity }).click();
    // Stage titles are spoken and shown as pictures to the child; the written titles live in the grown-up zone.
    await page.locator('[data-zone="grown-up"] > summary').click();
    await expect(page.getByRole("heading", { name: item.first, exact: true })).toBeVisible();
    await page.getByRole("button", { name: item.nextButton }).click();
    await expect(page.getByRole("heading", { name: item.next, exact: true })).toBeVisible();
  });
}

for (const locale of ["en", "id", "ar"] as const) {
  test(`Learning Room reflows at 320px without horizontal overflow in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto(`/${locale}/play`);
    const measurements = await page.evaluate(() => {
      const tabs = document.querySelector(".learning-tabs");
      const tiles = document.querySelector("#learning-tiles");
      const frame = document.querySelector(".locale-frame");
      if (!tabs || !tiles || !frame) throw new Error("Learning Room layout is incomplete");
      const bounds = (element: Element) => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left, right: rect.right, width: rect.width, scrollWidth: (element as HTMLElement).scrollWidth, clientWidth: (element as HTMLElement).clientWidth };
      };
      return { viewportWidth: document.documentElement.clientWidth, documentWidth: document.documentElement.scrollWidth, tabs: bounds(tabs), tiles: bounds(tiles), frame: bounds(frame) };
    });
    expect(measurements.documentWidth).toBeLessThanOrEqual(measurements.viewportWidth);
    expect(measurements.tabs.scrollWidth).toBeLessThanOrEqual(measurements.tabs.clientWidth);
    expect(measurements.tiles.scrollWidth).toBeLessThanOrEqual(measurements.tiles.clientWidth);
    expect(measurements.tabs.left).toBeGreaterThanOrEqual(0);
    expect(measurements.tabs.right).toBeLessThanOrEqual(320);
    await expect(page.locator("#learning-tiles button").first()).toBeVisible();
  });
}


for (const locale of ["en", "id", "ar"] as const) {
  test(`activity choices remain within the 320px viewport with usable touch targets in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto(`/${locale}/play`);
    const activityNames = {
      en: ["Imagine a Garden", "From Seed to Plant", "A Kindness Moment"],
      id: ["Bayangkan Taman", "Dari Biji Menjadi Tanaman", "Momen Kebaikan"],
      ar: ["تخيّل حديقة", "من بذرة إلى نبتة", "لحظة لطف"],
    }[locale];
    for (const name of activityNames) {
      await page.getByRole("button", { name }).click();
      const measurements = await page.evaluate(() => {
        const stage = document.querySelector(".activity-stage");
        const choices = document.querySelector(".activity-choices");
        if (!stage) return null;
        const rect = (element: Element) => {
          const box = element.getBoundingClientRect();
          return { left: box.left, right: box.right, width: box.width, scrollWidth: (element as HTMLElement).scrollWidth, clientWidth: (element as HTMLElement).clientWidth };
        };
        const buttons = choices ? [...choices.querySelectorAll("button")].map(button => {
          const box = button.getBoundingClientRect();
          return { left: box.left, right: box.right, height: box.height };
        }) : [];
        return { viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, stage: rect(stage), choices: choices ? rect(choices) : null, buttons };
      });
      expect(measurements).not.toBeNull();
      expect(measurements!.document).toBeLessThanOrEqual(measurements!.viewport);
      expect(measurements!.stage.left).toBeGreaterThanOrEqual(0);
      expect(measurements!.stage.right).toBeLessThanOrEqual(320);
      if (measurements!.choices) expect(measurements!.choices.scrollWidth).toBeLessThanOrEqual(measurements!.choices.clientWidth);
      for (const button of measurements!.buttons) {
        expect(button.left).toBeGreaterThanOrEqual(0);
        expect(button.right).toBeLessThanOrEqual(320);
        expect(button.height).toBeGreaterThanOrEqual(44);
      }
    }
  });
}


// Wider phone viewport regression coverage complements the 320px minimum-width checks.
for (const viewportWidth of [360, 390, 430] as const) {
  for (const locale of ["en", "id", "ar"] as const) {
    test(`Play experience remains contained at ${viewportWidth}px in ${locale}`, async ({ page }) => {
      await page.setViewportSize({ width: viewportWidth, height: 844 });
      await page.goto(`/${locale}/play`);
      const layout = await page.evaluate(() => {
        const selectors = [".locale-frame", ".learning-tabs", "#learning-tiles", ".activity-picker"];
        const elements = selectors.map((selector) => {
          const element = document.querySelector(selector) as HTMLElement | null;
          if (!element) throw new Error(`Missing layout region: ${selector}`);
          const rect = element.getBoundingClientRect();
          return {
            selector,
            left: rect.left,
            right: rect.right,
            clientWidth: element.clientWidth,
            scrollWidth: element.scrollWidth,
          };
        });
        return {
          viewport: document.documentElement.clientWidth,
          document: document.documentElement.scrollWidth,
          elements,
        };
      });
      expect(layout.document).toBeLessThanOrEqual(layout.viewport);
      for (const element of layout.elements) {
        expect(element.left, element.selector).toBeGreaterThanOrEqual(0);
        expect(element.right, element.selector).toBeLessThanOrEqual(viewportWidth);
        expect(element.scrollWidth, element.selector).toBeLessThanOrEqual(element.clientWidth);
      }
      await page.getByRole("tab").last().click();
      await expect(page.locator("#learning-tiles button").first()).toBeVisible();
      await page.getByRole("button", { name: locale === "en" ? "From Seed to Plant" : locale === "id" ? "Dari Biji Menjadi Tanaman" : "من بذرة إلى نبتة" }).click();
      await expect(page.locator(".activity-stage h3")).toBeVisible();
      const stage = await page.locator(".activity-stage").evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left, right: rect.right };
      });
      expect(stage.left).toBeGreaterThanOrEqual(0);
      expect(stage.right).toBeLessThanOrEqual(viewportWidth);
    });
  }
}


test("publication is blocked until every review, translation and media-rights gate is complete", () => {
  const offline = DRAFT_ACTIVITIES.find((activity) => activity.id === "activity-materials-detective-001");
  if (!offline) throw new Error("Offline materials activity is missing");
  const publishedWithDraftTranslations = {
    ...offline,
    review: { educational: "published" as const, language: "approved" as const, safety: "approved" as const, accessibility: "approved" as const },
  };
  expect(validateActivityLibrary([publishedWithDraftTranslations]).errors).toContain(
    `Published activity has incomplete translations: ${offline.id}`,
  );

  const publishedWithPendingMedia = {
    ...DRAFT_ACTIVITIES[0],
    media: [{ assetId: "test-pending-image", mediaType: "image" as const, purpose: "test pending rights", rightsState: "pending" as const }],
    review: { educational: "published" as const, language: "approved" as const, safety: "approved" as const, accessibility: "approved" as const },
    translations: { en: "approved" as const, ar: "approved" as const, id: "approved" as const },
  };
  expect(validateActivityLibrary([publishedWithPendingMedia]).errors).toContain(
    `Published activity has uncleared media: ${publishedWithPendingMedia.id}`,
  );

  const fullyClearedOffline = {
    ...publishedWithDraftTranslations,
    translations: { en: "approved" as const, ar: "approved" as const, id: "approved" as const },
  };
  expect(validateActivityLibrary([fullyClearedOffline])).toEqual({ valid: true, errors: [] });
});


test("activity picker and choices are fully keyboard operable with visible focus and reset", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/play");
  const picker = page.getByRole("group", { name: "Choose an activity" });
  const kindness = picker.getByRole("button", { name: "A Kindness Moment" });
  await kindness.focus();
  await expect(kindness).toBeFocused();
  const focusStyle = await kindness.evaluate((element) => {
    const style = getComputedStyle(element);
    return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth, outlineColor: style.outlineColor };
  });
  expect(focusStyle.outlineStyle).not.toBe("none");
  expect(focusStyle.outlineWidth).not.toBe("0px");
  await page.keyboard.press("Enter");
  await expect(kindness).toHaveAttribute("aria-pressed", "true");
  const help = page.getByRole("button", { name: /Ask if they would like help/ });
  await help.focus();
  await page.keyboard.press("Space");
  await expect(help).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toContainText("That is one possibility.");
  const reset = page.getByRole("button", { name: "Start again" });
  await reset.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveCount(0);
  await expect(kindness).toHaveAttribute("aria-pressed", "true");
});

test("unreviewed Stage 8B library drafts are not exposed as child-facing activity choices", async ({ page }) => {
  await page.goto("/en/play");
  const picker = page.getByRole("group", { name: "Choose an activity" });
  await expect(picker.getByRole("button")).toHaveCount(3);
  await expect(page.getByText("The Picture Detective")).toHaveCount(0);
  await expect(page.getByText("The Pattern Parade")).toHaveCount(0);
  await expect(page.getByText("Everyday Materials Detective")).toHaveCount(0);
});


test("small accent eyebrow text uses a contrast-safe foreground on the light surface", async ({ page }) => {
  await page.goto("/en/play");
  const eyebrow = page.locator(".activity-heading .eyebrow");
  await expect(eyebrow).toBeVisible();
  await expect(eyebrow).toHaveCSS("color", "rgb(8, 125, 185)");
});


for (const localeCase of [
  { locale: "id", picker: "Pilih aktivitas", activity: "Momen Kebaikan", answer: "Tanyakan apakah ia ingin dibantu", feedback: "Itu salah satu kemungkinan.", reset: "Mulai lagi" },
  { locale: "ar", picker: "اختر نشاطاً", activity: "لحظة لطف", answer: "اسأله إن كان يرغب في المساعدة", feedback: "هذا احتمال واحد.", reset: "ابدأ من جديد" },
] as const) {
  test(`activity picker and choices support keyboard interaction in ${localeCase.locale}`, async ({ page }) => {
    await page.goto(`/${localeCase.locale}/play`);
    const picker = page.getByRole("group", { name: localeCase.picker });
    const activity = picker.getByRole("button", { name: localeCase.activity });
    await activity.focus();
    await page.keyboard.press("Enter");
    await expect(activity).toHaveAttribute("aria-pressed", "true");
    const answer = page.getByRole("button", { name: new RegExp(localeCase.answer) });
    await answer.focus();
    await page.keyboard.press("Space");
    await expect(answer).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("status")).toContainText(localeCase.feedback);
    await page.getByRole("button", { name: localeCase.reset }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("status")).toHaveCount(0);
  });
}


test("small numbered section labels use the contrast-safe accent foreground", async ({ page }) => {
  await page.goto("/en/platform");
  const label = page.locator(".workflow-step").first();
  await expect(label).toBeVisible();
  await expect(label).toHaveCSS("color", "rgb(40, 120, 111)");
});


test("counting challenge requires touching each apple before selecting the total", async ({ page }) => {
  await page.goto("/en/play");
  await page.locator(".age-settings > summary").click();
  await page.getByLabel("Child's age group").selectOption("3-4");
  await page.getByRole("button", { name: "Count the Fruit" }).click();
  await expect(page.getByRole("button", { name: "3", exact: true })).toHaveCount(0);
  for (const n of [1, 2, 3]) await page.getByRole("button", { name: "Apple " + n }).click();
  await expect(page.getByText("Apples counted: 3 / 3")).toBeVisible();
  await page.getByRole("button", { name: "3", exact: true }).click();
  await expect(page.getByRole("status").last()).toContainText("We counted three apples together!");
});
test("changing age band resets the current activity and its previous answer",async({page})=>{
  await page.goto("/en/play");
  await page.locator(".age-settings summary").click();
  const age=page.getByLabel("Child's age group");
  await page.getByRole("button",{name:"A Kindness Moment"}).click();
  await page.getByRole("button",{name:"Ask if they would like help"}).click();
  await expect(page.getByRole("status")).toBeVisible();
  await age.selectOption("2-3");
  await expect(page.locator(".activity-picker button[aria-pressed='true']")).toHaveAccessibleName("The Little Sound Hunt");
  await expect(page.getByRole("status")).toHaveCount(0);
  await age.selectOption("4-5");
  await expect(page.locator(".activity-picker button[aria-pressed='true']")).toHaveAccessibleName("Imagine a Garden");
});

test("parent-controlled age selection adapts activities to the selected band", async ({ page }) => {
  await page.goto("/en/play");
  await page.locator(".age-settings > summary").click();
  const age = page.getByLabel("Child's age group");
  await expect(age).toHaveValue("4-5");
  await expect(page.locator(".activity-picker button")).toHaveCount(3);
  await age.selectOption("2-3");
  await expect(page.getByRole("button", { name: "The Little Sound Hunt" })).toBeVisible();
  await expect(page.locator(".activity-picker button")).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Count the Fruit" })).toHaveCount(0);
  await age.selectOption("3-4");
  await expect(page.getByRole("button", { name: "Count the Fruit" })).toBeVisible();
  await expect(page.getByRole("button", { name: "A Kindness Moment" })).toBeVisible();
  await expect(page.locator(".activity-picker button")).toHaveCount(2);
  await age.selectOption("4-5");
  await expect(page.getByRole("button", { name: "Imagine a Garden" })).toBeVisible();
  await expect(page.getByRole("button", { name: "From Seed to Plant" })).toBeVisible();
  await expect(page.locator(".activity-picker button")).toHaveCount(3);
});
test("age group controls are localised and preserve Arabic right-to-left layout",async({page})=>{
  await page.goto("/id/play");
  await page.locator(".age-settings summary").click();
  await expect(page.getByLabel("Kelompok usia anak")).toBeVisible();
  await expect(page.getByText("Pengaturan Orang Dewasa")).toBeVisible();
  await page.goto("/ar/play");
  await expect(page.locator(".locale-frame")).toHaveAttribute("dir","rtl");
  await page.locator(".age-settings summary").click();
  await expect(page.getByLabel("الفئة العمرية للطفل")).toBeVisible();
  await expect(page.getByText("إعدادات الكبار")).toBeVisible();
  await page.getByLabel("الفئة العمرية للطفل").selectOption("2-3");
  await expect(page.locator("#learning-tiles button")).toHaveCount(3);
  await expect(page.locator("#learning-tiles")).toHaveAttribute("dir","rtl");
});

test("age selection is temporary and is not persisted as a child profile",async({page})=>{
  await page.goto("/en/play");
  await page.locator(".age-settings summary").click();
  const age=page.getByLabel("Child's age group");
  await age.selectOption("2-3");
  await expect(age).toHaveValue("2-3");
  await expect(page.getByText(/not saved to a child profile/)).toBeVisible();
  await page.reload();
  await page.locator(".age-settings summary").click();
  await expect(page.getByLabel("Child's age group")).toHaveValue("4-5");
});


test("muted interface text meets WCAG AA contrast on canvas and notice surfaces", async ({ page }) => {
  await page.goto("/en/platform");
  const ratios = await page.evaluate(() => {
    const foreground = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim();
    const rgb = (hex: string) => {
      const value = hex.replace("#", "");
      return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255);
    };
    const luminance = (hex: string) => rgb(hex).map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    ).reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
    return ["#fbf7f0", "#f4ead9", "#f6eee3"].map((background) => {
      const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
      return (values[0] + 0.05) / (values[1] + 0.05);
    });
  });
  for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(4.5);
});

test("parent and admin previews clearly distinguish proposed features from available functionality in all locales", async ({ page }) => {
  const cases = [
    { locale: "en", parent: "A preview of possible parent features. Family accounts, profiles, progress and controls are not available yet.", parentCard: "Planned: Family profiles", admin: "A preview of a proposed staff workflow. No content-management or publishing tools are available yet.", adminCard: "Proposed: Create" },
    { locale: "id", parent: "Pratinjau fitur orang tua yang mungkin dikembangkan. Akun keluarga, profil, perkembangan, dan kontrol belum tersedia.", parentCard: "Profil keluarga (fitur rencana)", admin: "Pratinjau alur kerja staf yang diusulkan. Alat pengelolaan konten dan penerbitan belum tersedia.", adminCard: "Buat (langkah usulan)" },
    { locale: "ar", parent: "معاينة لميزات أسرية محتملة. حسابات الأسرة والملفات والتقدم والضوابط غير متاحة حالياً.", parentCard: "ملفات الأسرة (ميزة مقترحة)", admin: "معاينة لمسار عمل مقترح للموظفين. أدوات إدارة المحتوى والنشر غير متاحة حالياً.", adminCard: "إنشاء (خطوة مقترحة)" },
  ] as const;

  for (const item of cases) {
    await page.goto(`/${item.locale}/parents`);
    await expect(page.locator(".platform-hero .intro")).toHaveText(item.parent);
    await page.locator("details.grown-up-gate > summary").click();
    await expect(page.getByRole("heading", { name: item.parentCard })).toBeVisible();

    await page.goto(`/${item.locale}/admin`);
    await expect(page.locator(".platform-hero .intro")).toHaveText(item.admin);
    await expect(page.getByRole("heading", { name: item.adminCard })).toBeVisible();
    await expect(page.locator(".prototype-notice")).toContainText(item.locale === "en" ? "no staff authentication" : item.locale === "id" ? "belum memiliki autentikasi staf" : "لا يتضمن مصادقة للموظفين");
  }
});
