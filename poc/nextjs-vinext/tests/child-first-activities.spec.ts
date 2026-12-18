import { expect, test, type Page } from "@playwright/test";

// Child-first remediation (educator review, 18 Dec 2026): narration, picture-first child zone,
// grown-up zone, large targets, synthesised Sound Hunt chirp, and no recording or storage.

type Probe = {
  utterances: { text: string; lang: string }[];
  // Ordered timeline: "speak:<text>", "end:<text>" and "chirp" (one per oscillator), with times in ms.
  events: { kind: string; at: number }[];
  oscillatorStarts: number; getUserMediaCalls: number;
  storageWrites: number; storageReads: number; storageRemovals: number; storageClears: number; storageKeyReads: number;
  storageOps: { op: string; area: string; key: string }[];
  cookieWrites: number; cookieReads: number; cookieStoreCalls: number; indexedDBOpens: number;
};

// speechMs: how long each fake utterance "lasts" before onend fires. null = onend never fires
// (as on some devices), so the app must fall back to its own timer.
async function installProbes(page: Page, options: { speechMs?: number | null } = {}) {
  const speechMs = options.speechMs === undefined ? 400 : options.speechMs;
  await page.addInitScript((speechMs: number | null) => {
    const probe = {
      utterances: [] as { text: string; lang: string }[], events: [] as { kind: string; at: number }[],
      oscillatorStarts: 0, getUserMediaCalls: 0,
      storageWrites: 0, storageReads: 0, storageRemovals: 0, storageClears: 0, storageKeyReads: 0,
      storageOps: [] as { op: string; area: string; key: string }[],
      cookieWrites: 0, cookieReads: 0, cookieStoreCalls: 0, indexedDBOpens: 0,
    };
    (window as unknown as { __nkProbe: typeof probe }).__nkProbe = probe;
    const log = (kind: string) => probe.events.push({ kind, at: performance.now() });
    class FakeUtterance { text: string; lang = ""; rate = 1; pitch = 1; onend: (() => void) | null = null; onerror: (() => void) | null = null; constructor(text: string) { this.text = text; } }
    (window as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance = FakeUtterance;
    let current: FakeUtterance | null = null;
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        speak(u: FakeUtterance) {
          probe.utterances.push({ text: u.text, lang: u.lang });
          log(`speak:${u.text}`);
          current = u;
          if (speechMs !== null) window.setTimeout(() => { if (current !== u) return; current = null; log(`end:${u.text}`); u.onend?.(); }, speechMs);
        },
        // Like a real browser: cancelling stops the utterance that is playing and fires its onerror.
        // "cancel:<text>" is logged only when an utterance was actually cut off.
        cancel() { const u = current; current = null; if (u) { log(`cancel:${u.text}`); u.onerror?.(); } },
        resume() {}, pause() {}, getVoices() { return []; },
      },
    });
    class FakeAudioContext {
      currentTime = 0;
      destination = {};
      createOscillator() { return { type: "", frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() { probe.oscillatorStarts++; log("chirp"); }, stop() {} }; }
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
    // Record every Web Storage call with its area and key, so a failure shows exactly who touched what.
    const area = (storage: Storage) => { try { return storage === window.sessionStorage ? "session" : "local"; } catch { return "unknown"; } };
    const record = (op: string, storage: Storage, key: string) => probe.storageOps.push({ op, area: area(storage), key });
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (this: Storage, key: string, value: string) { probe.storageWrites++; record("setItem", this, key); return originalSetItem.call(this, key, value); };
    const originalGetItem = Storage.prototype.getItem;
    Storage.prototype.getItem = function (this: Storage, key: string) { probe.storageReads++; record("getItem", this, key); return originalGetItem.call(this, key); };
    const originalRemoveItem = Storage.prototype.removeItem;
    Storage.prototype.removeItem = function (this: Storage, key: string) { probe.storageRemovals++; record("removeItem", this, key); return originalRemoveItem.call(this, key); };
    const originalClear = Storage.prototype.clear;
    Storage.prototype.clear = function (this: Storage) { probe.storageClears++; record("clear", this, ""); return originalClear.call(this); };
    const originalKey = Storage.prototype.key;
    Storage.prototype.key = function (this: Storage, index: number) { probe.storageKeyReads++; record("key", this, String(index)); return originalKey.call(this, index); };
    const cookie = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
    if (cookie?.set && cookie.get) {
      const getCookie = cookie.get; const setCookie = cookie.set;
      Object.defineProperty(document, "cookie", {
        configurable: true,
        get() { probe.cookieReads++; return getCookie.call(document); },
        set(value: string) { probe.cookieWrites++; setCookie.call(document, value); },
      });
    }
    const store = (window as unknown as { cookieStore?: Record<string, unknown> }).cookieStore;
    if (store) {
      for (const method of ["get", "getAll", "set", "delete"]) {
        const original = store[method];
        if (typeof original === "function") store[method] = (...args: unknown[]) => { probe.cookieStoreCalls++; return (original as (...a: unknown[]) => unknown).apply(store, args); };
      }
    }
    if (window.indexedDB) {
      const originalOpen = window.indexedDB.open.bind(window.indexedDB);
      window.indexedDB.open = (...args: Parameters<IDBFactory["open"]>) => { probe.indexedDBOpens++; return originalOpen(...args); };
    }
  }, speechMs);
}

// The vinext framework runtime (not NovaKidz code) clears two of its own sessionStorage
// housekeeping flags on page load. These exact removals are the only storage calls allowed.
// Source: cloudflare/vinext packages/vinext/src/server/app-browser-entry.ts (clearReloadFlag)
// and app-browser-navigation-controller.ts (clearHardNavigationLoopGuard).
const allowedFrameworkStorageOps = new Set([
  "removeItem session __vinext_rsc_initial_reload__",
  "removeItem session __vinext_hard_navigation_target__",
]);

// Every privacy probe must stay at zero: no microphone, no cookie use, and no Web Storage
// or IndexedDB use apart from the framework removals above. Soft assertions report every probe.
function expectNoPrivacyAccess(result: Probe) {
  const unexpected = result.storageOps.map((o) => `${o.op} ${o.area} ${o.key}`).filter((o) => !allowedFrameworkStorageOps.has(o));
  expect.soft(unexpected, "Web Storage calls other than the allowed framework removals").toEqual([]);
  expect.soft(result.storageWrites, "Storage.setItem calls").toBe(0);
  expect.soft(result.storageReads, "Storage.getItem calls").toBe(0);
  expect.soft(result.storageClears, "Storage.clear calls").toBe(0);
  expect.soft(result.storageKeyReads, "Storage.key calls").toBe(0);
  expect.soft(result.getUserMediaCalls, "getUserMedia calls").toBe(0);
  expect.soft(result.cookieReads, "document.cookie reads").toBe(0);
  expect.soft(result.cookieWrites, "document.cookie writes").toBe(0);
  expect.soft(result.cookieStoreCalls, "cookieStore calls").toBe(0);
  expect.soft(result.indexedDBOpens, "indexedDB.open calls").toBe(0);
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
    expectNoPrivacyAccess(final);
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

const soundTitle = "The Little Sound Hunt";
const soundQuestion = "Which one says tweet-tweet?";

function soundSequence(events: Probe["events"]) {
  const at = (kind: string) => events.find((event) => event.kind === kind)?.at;
  const chirps = events.filter((event) => event.kind === "chirp");
  return { titleSpoken: at(`speak:${soundTitle}`), titleEnded: at(`end:${soundTitle}`), firstChirp: chirps[0]?.at, chirps: chirps.length, question: at(`speak:${soundQuestion}`) };
}

test("opening Sound Hunt plays title, then chirp, then question, with no overlap", async ({ page }) => {
  await installProbes(page, { speechMs: 600 });
  await openPlay(page, "en", "2-3");
  await page.evaluate(() => { (window as unknown as { __nkProbe: Probe }).__nkProbe.events.length = 0; });
  await page.locator('.activity-picker button[data-activity="sound"]').click();
  await expect.poll(async () => soundSequence((await probe(page)).events).question).toBeDefined();
  const s = soundSequence((await probe(page)).events);
  expect(s.titleSpoken).toBeDefined();
  expect(s.titleEnded).toBeDefined();
  expect(s.chirps).toBe(3);
  // The bird starts only after the title has finished speaking.
  expect(s.firstChirp!).toBeGreaterThanOrEqual(s.titleEnded!);
  // The question is asked only after the whole chirp (three notes, ~0.8 s) has played.
  expect(s.question!).toBeGreaterThanOrEqual(s.firstChirp! + 800);
});

test("Sound Hunt still waits for the title when the device never reports speech end", async ({ page }) => {
  await installProbes(page, { speechMs: null });
  await openPlay(page, "en", "2-3");
  await page.evaluate(() => { (window as unknown as { __nkProbe: Probe }).__nkProbe.events.length = 0; });
  await page.locator('.activity-picker button[data-activity="sound"]').click();
  await expect.poll(async () => soundSequence((await probe(page)).events).question, { timeout: 10_000 }).toBeDefined();
  const s = soundSequence((await probe(page)).events);
  // Fallback: at least 2 s (or ~150 ms per character) after the title starts.
  expect(s.firstChirp! - s.titleSpoken!).toBeGreaterThanOrEqual(Math.max(2000, soundTitle.length * 150));
  expect(s.question!).toBeGreaterThan(s.firstChirp!);
});

test("tapping another control during the Sound Hunt title cancels the queued chirp", async ({ page }) => {
  await installProbes(page, { speechMs: 1500 });
  await openPlay(page, "en", "2-3");
  await page.evaluate(() => { (window as unknown as { __nkProbe: Probe }).__nkProbe.events.length = 0; });
  await page.locator('.activity-picker button[data-activity="sound"]').click();
  await page.getByRole("button", { name: "Bird" }).click();
  await page.waitForTimeout(3500);
  const s = soundSequence((await probe(page)).events);
  expect(s.chirps).toBe(0);
  expect(s.question).toBeUndefined();
});

async function startSoundHuntTitle(page: Page) {
  await installProbes(page, { speechMs: 1500 });
  await openPlay(page, "en", "2-3");
  await page.evaluate(() => { (window as unknown as { __nkProbe: Probe }).__nkProbe.events.length = 0; });
  await page.locator('.activity-picker button[data-activity="sound"]').click();
  await expect.poll(async () => soundSequence((await probe(page)).events).titleSpoken).toBeDefined();
}

async function expectTitleStoppedAndNothingQueued(page: Page) {
  await page.waitForTimeout(3500);
  const events = (await probe(page)).events;
  const s = soundSequence(events);
  expect(s.titleSpoken, "same document: the title was spoken before the change").toBeDefined();
  expect(events.map((e) => e.kind), "the title still playing was stopped").toContain(`cancel:${soundTitle}`);
  expect(s.titleEnded, "the title was not left to finish").toBeUndefined();
  expect(s.chirps, "no queued chirp").toBe(0);
  expect(s.question, "no queued question").toBeUndefined();
}

test("changing the age group during the Sound Hunt title stops it and the queued steps", async ({ page }) => {
  await startSoundHuntTitle(page);
  await page.getByLabel("Child's age group").selectOption("3-4");
  await expectTitleStoppedAndNothingQueued(page);
});

test("changing the learning language during the Sound Hunt title stops it and the queued steps", async ({ page }) => {
  await startSoundHuntTitle(page);
  await page.getByLabel("Learning language").selectOption("id");
  await expectTitleStoppedAndNothingQueued(page);
});

test("leaving Play during the Sound Hunt title stops it and the queued steps", async ({ page }) => {
  await startSoundHuntTitle(page);
  await page.getByRole("link", { name: "Parents" }).click();
  await expect(page).toHaveURL(/\/en\/parents$/);
  await expect(page.locator(".activity-explorer")).toHaveCount(0);
  await expectTitleStoppedAndNothingQueued(page);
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
