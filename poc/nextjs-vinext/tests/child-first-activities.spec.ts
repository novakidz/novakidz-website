import { expect, test, type Page } from "@playwright/test";

// Child-first remediation (educator review, 18 Dec 2026): narration, picture-first child zone,
// grown-up zone, large targets, synthesised Sound Hunt chirp, and no recording or storage.

type Probe = { utterances: { text: string; lang: string }[]; oscillatorStarts: number; getUserMediaCalls: number; storageWrites: number; storageReads: number; cookieWrites: number };

async function installProbes(page: Page) {
  await page.addInitScript(() => {
    const probe = { utterances: [] as { text: string; lang: string }[], oscillatorStarts: 0, getUserMediaCalls: 0, storageWrites: 0, storageReads: 0, cookieWrites: 0 };
    (window as unknown as { __nkProbe: typeof probe }).__nkProbe = probe;
    class FakeUtterance { text: string; lang = ""; rate = 1; pitch = 1; constructor(text: string) { this.text = text; } }
    (window as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance = FakeUtterance;
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: { speak(u: FakeUtterance) { probe.utterances.push({ text: u.text, lang: u.lang }); }, cancel() {}, resume() {}, pause() {}, getVoices() { return []; } },
    });
    class FakeAudioContext {
      currentTime = 0;
      destination = {};
      createOscillator() { return { type: "", frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() { probe.oscillatorStarts++; }, stop() {} }; }
      createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
      close() { return Promise.resolve(); }
    }
    (window as unknown as { AudioContext: unknown }).AudioContext = FakeAudioContext;
    const fakeGetUserMedia = () => { probe.getUserMediaCalls++; return Promise.reject(new Error("blocked in test")); };
    if (navigator.mediaDevices) {
      Object.defineProperty(navigator.mediaDevices, "getUserMedia", { configurable: true, value: fakeGetUserMedia });
    } else {
      Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia: fakeGetUserMedia } });
    }
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (this: Storage, ...args: [string, string]) { probe.storageWrites++; return originalSetItem.apply(this, args); };
    const originalGetItem = Storage.prototype.getItem;
    Storage.prototype.getItem = function (this: Storage, key: string) { probe.storageReads++; return originalGetItem.call(this, key); };
    const cookie = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
    if (cookie?.set && cookie.get) {
      const getCookie = cookie.get; const setCookie = cookie.set;
      Object.defineProperty(document, "cookie", { configurable: true, get() { return getCookie.call(document); }, set(value: string) { probe.cookieWrites++; setCookie.call(document, value); } });
    }
  });
}

const probe = (page: Page) => page.evaluate(() => (window as unknown as { __nkProbe: Probe }).__nkProbe);

const activitiesByBand = { "2-3": ["sound"], "3-4": ["count", "kindness"], "4-5": ["garden", "seed", "kindness"] } as const;
const langs = { en: "en-US", id: "id-ID", ar: "ar-SA" } as const;

async function openPlay(page: Page, locale: keyof typeof langs, band: keyof typeof activitiesByBand) {
  await page.goto("/en/play");
  if (locale !== "en") await page.getByLabel("Learning language").selectOption(locale);
  await page.locator(".age-settings > summary").click();
  await page.getByLabel("Child's age group").selectOption(band);
}

for (const locale of ["en", "id", "ar"] as const) {
  test(`every activity speaks in ${locale} when opened and again from the speaker button`, async ({ page }) => {
    await installProbes(page);
    const foreignRequests: string[] = [];
    page.on("request", (request) => { const host = new URL(request.url()).hostname; if (host !== "127.0.0.1" && host !== "localhost") foreignRequests.push(request.url()); });
    for (const band of Object.keys(activitiesByBand) as (keyof typeof activitiesByBand)[]) {
      await openPlay(page, locale, band);
      for (const activity of activitiesByBand[band]) {
        const before = (await probe(page)).utterances.length;
        await page.locator(`.activity-picker button[data-activity="${activity}"]`).click();
        await expect.poll(async () => (await probe(page)).utterances.length).toBeGreaterThan(before);
        const opened = (await probe(page)).utterances;
        expect(opened[opened.length - 1].lang).toBe(langs[locale]);
        const child = page.locator(`[data-zone="child"][data-activity-zone="${activity}"]`);
        await expect(child).toBeVisible();
        const afterOpen = opened.length;
        await child.locator(".speak-again").click();
        await expect.poll(async () => (await probe(page)).utterances.length).toBeGreaterThan(afterOpen);
      }
    }
    const final = await probe(page);
    expect(final.getUserMediaCalls).toBe(0);
    expect(final.storageWrites).toBe(0);
    expect(final.storageReads).toBe(0);
    expect(final.cookieWrites).toBe(0);
    expect(foreignRequests).toEqual([]);
  });

  test(`voice off stops all narration and the chirp in ${locale}`, async ({ page }) => {
    await installProbes(page);
    for (const band of Object.keys(activitiesByBand) as (keyof typeof activitiesByBand)[]) {
      await openPlay(page, locale, band);
      await page.locator(".voice-toggle").click();
      await expect(page.locator(".voice-toggle")).toHaveAttribute("aria-pressed", "false");
      for (const activity of activitiesByBand[band]) {
        await page.locator(`.activity-picker button[data-activity="${activity}"]`).click();
        const child = page.locator(`[data-zone="child"][data-activity-zone="${activity}"]`);
        await child.locator(".speak-again").click();
        const firstChoice = child.locator(".activity-choices button, .count-apple").first();
        if (await firstChoice.count()) await firstChoice.click();
        await child.locator(".activity-start-again").click();
      }
      await page.waitForTimeout(1200);
      const result = await probe(page);
      expect(result.utterances).toHaveLength(0);
      expect(result.oscillatorStarts).toBe(0);
    }
  });
}

test("every child-facing control gives spoken feedback when tapped", async ({ page }) => {
  await installProbes(page);
  for (const band of Object.keys(activitiesByBand) as (keyof typeof activitiesByBand)[]) {
    await openPlay(page, "en", band);
    for (const activity of activitiesByBand[band]) {
      await page.locator(`.activity-picker button[data-activity="${activity}"]`).click();
      if (activity === "count") for (const index of [1, 2, 3]) await page.getByRole("button", { name: `Apple ${index}` }).click();
      if (activity === "seed") await page.getByRole("button", { name: "Next picture" }).click();
      const child = page.locator(`[data-zone="child"][data-activity-zone="${activity}"]`);
      const count = await child.locator("button:not([disabled])").count();
      for (let index = 0; index < count; index++) {
        const button = child.locator("button:not([disabled])").nth(index);
        if (!(await button.isVisible())) continue;
        const before = (await probe(page)).utterances.length;
        await button.click();
        await expect.poll(async () => (await probe(page)).utterances.length, { message: `${activity} control ${index} should speak` }).toBeGreaterThan(before);
        await page.waitForTimeout(50);
      }
    }
  }
});

test("Arabic child zones inherit right-to-left direction", async ({ page }) => {
  await openPlay(page, "ar", "4-5");
  await page.locator('.activity-picker button[data-activity="garden"]').click();
  const direction = await page.locator('[data-zone="child"]').evaluate((element) => getComputedStyle(element).direction);
  expect(direction).toBe("rtl");
});

test("Sound Hunt plays a synthesised chirp, asks its question and needs no audio file", async ({ page }) => {
  await installProbes(page);
  await openPlay(page, "en", "2-3");
  await page.locator(".speak-again").click();
  await expect.poll(async () => (await probe(page)).oscillatorStarts).toBeGreaterThan(0);
  await expect.poll(async () => (await probe(page)).utterances.map((u) => u.text)).toContain("Which one says tweet-tweet?");
  await page.getByRole("button", { name: "Bird" }).click();
  await expect(page.getByRole("status")).toContainText("You found the bird.");
  await expect(page.locator("audio, video")).toHaveCount(0);
});

test("counting speaks one number per apple, in order", async ({ page }) => {
  await installProbes(page);
  await openPlay(page, "en", "3-4");
  await page.locator('.activity-picker button[data-activity="count"]').click();
  const before = (await probe(page)).utterances.length;
  for (const index of [1, 2, 3]) await page.getByRole("button", { name: `Apple ${index}` }).click();
  const spoken = (await probe(page)).utterances.slice(before).map((u) => u.text);
  expect(spoken).toEqual(["one", "two", "three"]);
});

test("child-zone controls are at least 64 px on a phone and use no instruction paragraphs", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const band of Object.keys(activitiesByBand) as (keyof typeof activitiesByBand)[]) {
    await openPlay(page, "en", band);
    for (const activity of activitiesByBand[band]) {
      await page.locator(`.activity-picker button[data-activity="${activity}"]`).click();
      if (activity === "count") for (const index of [1, 2, 3]) await page.getByRole("button", { name: `Apple ${index}` }).click();
      const child = page.locator(`[data-zone="child"][data-activity-zone="${activity}"]`);
      const sizes = await child.locator("button").evaluateAll((elements) => elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      }));
      expect(sizes.length).toBeGreaterThan(0);
      for (const size of sizes) {
        expect(size.width).toBeGreaterThanOrEqual(64);
        expect(size.height).toBeGreaterThanOrEqual(64);
      }
      const pickerSizes = await page.locator(".activity-picker button").evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height));
      for (const height of pickerSizes) expect(height).toBeGreaterThanOrEqual(64);
      const gaps = await page.locator('.activity-picker, [data-zone="child"] .activity-choices, [data-zone="child"] .count-apples, [data-zone="child"] .seed-step-actions').evaluateAll((elements) =>
        elements.map((element) => { const style = getComputedStyle(element); return [parseFloat(style.rowGap) || 0, parseFloat(style.columnGap) || 0]; }));
      for (const [rowGap, columnGap] of gaps) { expect(rowGap).toBeGreaterThanOrEqual(8); expect(columnGap).toBeGreaterThanOrEqual(8); }
      // Only the defined status line may be a paragraph in the child zone.
      await expect(child.locator("p:not(.child-status)")).toHaveCount(0);
      const grownUp = page.locator('[data-zone="grown-up"]');
      await expect(grownUp).toHaveCount(1);
      await expect(grownUp).not.toHaveAttribute("open", "");
    }
  }
});

test("grown-up zone keeps the caregiver, safety and privacy guidance", async ({ page }) => {
  await openPlay(page, "en", "4-5");
  await page.locator('.activity-picker button[data-activity="garden"]').click();
  const grownUp = page.locator('[data-zone="grown-up"]');
  await grownUp.locator("summary").click();
  await expect(grownUp).toContainText("You can also draw or imagine your garden on paper with a grown-up.");
  await expect(grownUp).toContainText("not saved, uploaded or shared");
  await page.locator('.activity-picker button[data-activity="kindness"]').click();
  await page.locator('[data-zone="grown-up"] > summary').click();
  await expect(page.locator('[data-zone="grown-up"]')).toContainText("Talk together with a grown-up");
  await expect(page.locator('[data-zone="grown-up"]')).toContainText("You do not have to fix the problem.");
  await expect(page.locator('[data-zone="grown-up"]')).toContainText("A trusted grown-up can help too.");
  await expect(page.locator('[data-zone="grown-up"]')).toContainText("Explore together. There are no scores");
});
