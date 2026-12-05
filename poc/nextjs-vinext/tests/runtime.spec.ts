import { expect, test } from "@playwright/test";

test("App Router server-rendered page and client hydration", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Platform foundation test" })).toBeVisible();
  await expect(page.getByText("This timestamp was rendered by the server component:")).toBeVisible();

  const button = page.getByRole("button", { name: "Test client interaction" });
  await expect(page.getByText("Button interaction count: 0")).toBeVisible();
  await button.click();
  await expect(page.getByText("Button interaction count: 1")).toBeVisible();
});

test("API health route returns the synthetic health payload", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  await expect(response).toBeOK();
  expect(await response.json()).toMatchObject({
    ok: true,
    app: "novakidz-platform-poc",
    purpose: "runtime-validation",
    data: "synthetic-only",
  });
});

test("streaming route resolves its Suspense boundary", async ({ page }) => {
  await page.goto("/streaming");
  await expect(page.getByRole("heading", { name: "Streaming SSR check" })).toBeVisible();
  await expect(page.getByTestId("streamed-content")).toBeVisible();
});

test("streaming response sends content in multiple chunks", async () => {
  const response = await fetch("http://127.0.0.1:3000/streaming");
  expect(response.ok).toBeTruthy();
  if (!response.body) throw new Error("Streaming response body is unavailable");

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const chunks: string[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(decoder.decode(value, { stream: true }));
  }
  chunks.push(decoder.decode());

  const html = chunks.join("");
  expect(html).toContain("Loading streamed server content");
  expect(html).toContain("Delayed server content rendered successfully");
  expect(chunks.filter(Boolean).length).toBeGreaterThan(1);
});

test("platform overview links to the three separated environments", async ({ page }) => {
  await page.goto("/platform");
  await expect(page.getByRole("heading", { name: "A little world of big discoveries." })).toBeVisible();
  await expect(page.getByRole("link", { name: /Explore environment/ })).toHaveCount(3);
});

test("child play environment renders the five learning pillars", async ({ page }) => {
  await page.goto("/play");
  await expect(page.getByRole("heading", { name: "What shall we discover today?" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Language & stories" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Growing together" })).toBeVisible();
});

test("parent and admin environments are separate and explicitly prototype-only", async ({ page }) => {
  await page.goto("/parents");
  await expect(page.getByRole("heading", { name: "A clearer view of their learning journey." })).toBeVisible();
  await expect(page.getByText(/No sign-in, family records/)).toBeVisible();

  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "Quality learning starts behind the scenes." })).toBeVisible();
  await expect(page.getByText(/no staff authentication/)).toBeVisible();
});
