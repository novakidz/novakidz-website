import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "public-site");

const expectedRoot = ["assets", "content", "404.html", "index.html", "robots.txt", "sitemap.xml"];
const expectedAssets = [
  "banner-ar.jpg",
  "banner-id.png",
  "nova-mascot.png",
  "nova-star-logo.svg",
  "og-card.svg",
];

const sorted = (items) => [...items].sort();
assert.deepEqual(sorted(await readdir(output)), sorted(expectedRoot));

const assetsDir = path.join(output, "assets");
assert.deepEqual(sorted(await readdir(assetsDir)), sorted(expectedAssets));
assert.deepEqual(await readdir(path.join(output, "content")), ["home.json"]);

const notFound = await readFile(path.join(output, "404.html"), "utf8");
assert.match(notFound, /lang="en"/);
assert.match(notFound, /lang="ar"/);
assert.match(notFound, /lang="id"/);
assert.match(notFound, /dir="rtl"/);

const html = await readFile(path.join(output, "index.html"), "utf8");
assert.match(html, /\/content\/home\.json/);
assert.match(html, /\/api\/latest-video/);
assert.match(html, /\/assets\/nova-star-logo\.svg/);

const translations = JSON.parse(
  await readFile(path.join(output, "content", "home.json"), "utf8"),
);
for (const locale of ["en", "ar", "id"]) {
  assert.ok(translations.translations?.[locale], `Missing ${locale} translations`);
}

const functionPath = path.join(root, "functions", "api", "latest-video.js");
assert.equal((await stat(functionPath)).isFile(), true);
assert.match(await readFile(functionPath, "utf8"), /export async function onRequestGet/);

for (const forbidden of [
  "README.md",
  ".github",
  "docs",
  "poc",
  "functions",
  "scripts",
  "package.json",
]) {
  await assert.rejects(stat(path.join(output, forbidden)));
}

console.log("PASS: public output contains only approved site files.");
console.log("PASS: Pages latest-video function remains at the project root.");
