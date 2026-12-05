import { expect, test } from "@playwright/test";
test("App Router server-rendered page and client hydration",async({page})=>{await page.goto("/runtime-check");await expect(page.getByRole("heading",{name:"Platform foundation test"})).toBeVisible();await expect(page.getByText("This timestamp was rendered by the server component:")).toBeVisible();const button=page.getByRole("button",{name:"Test client interaction"});await expect(page.getByText("Button interaction count: 0")).toBeVisible();await button.click();await expect(page.getByText("Button interaction count: 1")).toBeVisible();});
test("product homepage opens the NovaKidz platform instead of the engineering test screen",async({page})=>{
  await page.goto("/");
  await expect(page).toHaveURL(/\/en\/platform$/);
  await expect(page.getByRole("heading",{name:"A little world of big discoveries."})).toBeVisible();
});
test("API health route returns the synthetic health payload",async({request})=>{const response=await request.get("/api/health");expect(response.ok()).toBeTruthy();expect(await response.json()).toMatchObject({ok:true,app:"novakidz-platform-poc",purpose:"runtime-validation",data:"synthetic-only"});});
test("streaming route resolves its Suspense boundary",async({page})=>{await page.goto("/streaming");await expect(page.getByRole("heading",{name:"Streaming SSR check"})).toBeVisible();await expect(page.getByTestId("streamed-content")).toBeVisible();});
test("streaming response sends content in multiple chunks",async()=>{const response=await fetch("http://127.0.0.1:3000/streaming");expect(response.ok).toBeTruthy();if(!response.body)throw new Error("Streaming response body is unavailable");const reader=response.body.getReader();const decoder=new TextDecoder();const chunks:string[]=[];while(true){const{done,value}=await reader.read();if(done)break;chunks.push(decoder.decode(value,{stream:true}));}chunks.push(decoder.decode());const html=chunks.join("");expect(html).toContain("Loading streamed server content");expect(html).toContain("Delayed server content rendered successfully");expect(chunks.filter(Boolean).length).toBeGreaterThan(1);});
test("platform overview links to the three separated environments",async({page})=>{await page.goto("/platform");await expect(page.getByRole("heading",{name:"A little world of big discoveries."})).toBeVisible();await expect(page.getByRole("link",{name:/Explore environment/})).toHaveCount(3);});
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
test("Parents navigation opens the Parents page from the Play environment",async({page})=>{await page.goto("/en/play");await page.getByRole("navigation",{name:"Platform"}).getByRole("link",{name:"Parents"}).click();await expect(page).toHaveURL(/\\/en\\/parents$/);await expect(page.getByRole("heading",{name:"A clearer view of their learning journey."})).toBeVisible();});
test("parent environment asks for grown-up confirmation before showing family sections",async({page})=>{await page.goto("/parents");await expect(page).toHaveURL(/\/en\/parents$/);await expect(page.getByRole("heading",{name:"A clearer view of their learning journey."})).toBeVisible();const gate=page.locator("details.grown-up-gate");await expect(gate.locator("summary")).toContainText("A grown-up space");await expect(page.getByRole("heading",{name:"Family profiles"})).toHaveCount(0);await gate.locator("summary").click();await expect(page.getByRole("heading",{name:"Family profiles"})).toBeVisible();await expect(page.getByText(/No sign-in, family records/)).toBeVisible();await page.goto("/admin");await expect(page.getByRole("heading",{name:"Quality learning starts behind the scenes."})).toBeVisible();await expect(page.getByText(/no staff authentication/)).toBeVisible();});
for(const locale of ["en","ar","id"] as const){test(`locale ${locale} renders platform with correct language direction`,async({page})=>{await page.goto(`/${locale}/platform`);const frame=page.locator(".locale-frame");await expect(frame).toHaveAttribute("lang",locale);await expect(frame).toHaveAttribute("dir",locale==="ar"?"rtl":"ltr");await expect(page.locator("html")).toHaveAttribute("lang",locale);await expect(page.locator("html")).toHaveAttribute("dir",locale==="ar"?"rtl":"ltr");await expect(page.getByRole("navigation").last().getByRole("link")).toHaveCount(3);await expect(page.getByRole("heading",{level:1})).toBeVisible();});}
test("Arabic interface is RTL and links remain localised",async({page})=>{await page.goto("/ar/play");await expect(page.locator(".locale-frame")).toHaveAttribute("dir","rtl");await expect(page.getByRole("link",{name:"الأهل"})).toHaveAttribute("href","/ar/parents");await expect(page.getByRole("heading",{name:"ماذا نكتشف اليوم؟"})).toBeVisible();});
test("language switch preserves the current environment",async({page})=>{await page.goto("/id/parents");await page.getByRole("navigation",{name:"Bahasa"}).getByRole("link",{name:"AR"}).click();await expect(page).toHaveURL(/\/ar\/parents$/);await expect(page.locator(".locale-frame")).toHaveAttribute("dir","rtl");});
test("unknown locale and environment return not found",async({request})=>{expect((await request.get("/fr/platform")).status()).toBe(404);expect((await request.get("/en/unknown")).status()).toBe(404);});

test("first playable shape activity appears within Shapes and supports correct, retry, next and restart",async({page})=>{
  await page.goto("/en/play");
  await page.getByRole("tab",{name:"Shapes"}).click();
  await expect(page.getByRole("heading",{name:"Shape explorer"})).toBeVisible();
  await expect(page.getByText("Find this shape")).toBeVisible();
  await page.getByRole("button",{name:"Square"}).click();
  await expect(page.getByText("Not quite. Have another look.")).toBeVisible();
  await page.getByRole("button",{name:"Circle"}).click();
  await expect(page.getByText("Well done! You found it.")).toBeVisible();
  await page.getByRole("button",{name:"Next shape"}).click();
  await page.getByRole("button",{name:"Square"}).click();
  await page.getByRole("button",{name:"Next shape"}).click();
  await page.getByRole("button",{name:"Triangle"}).click();
  await page.getByRole("button",{name:"You explored all three shapes. Lovely work!"}).click();
  await expect(page.getByText("You explored all three shapes. Lovely work!")).toBeVisible();
  await page.getByRole("button",{name:"Play again"}).click();
  await expect(page.getByText("Shape 1 of 3")).toBeVisible();
});
test("shape activity is localised in Arabic and Indonesian",async({page})=>{
  await page.goto("/ar/play");
  await expect(page.getByRole("heading",{name:"مستكشف الأشكال"})).toBeVisible();
  await expect(page.getByRole("button",{name:"دائرة"})).toBeVisible();
  await page.goto("/id/play");
  await expect(page.getByRole("heading",{name:"Penjelajah Bentuk"})).toBeVisible();
  await expect(page.getByRole("button",{name:"Lingkaran"})).toBeVisible();
});
