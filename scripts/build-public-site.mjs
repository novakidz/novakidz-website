// BETA BRANCH (beta/id-en). Option B, 30-day test, owner decision 18 Dec 2026.
// Builds the public site (from main, plus a privacy page) and a static export of the learning app,
// English only for now, Play page only (no Parents, caregiver guides, Admin or Platform; Kindness off).
// Pages runs this for every branch build; on a non-production branch the result sits behind Access.
// Merging this to main is a production change and needs the owner's approval.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const app = path.join(root, "poc", "nextjs-vinext");
const output = path.join(root, "public-site");
const LAUNCH_LOCALES = ["en"];
const LAUNCH_PAGES = ["play"];
// Only the production build (Cloudflare Pages branch "main") may be indexed; every preview stays noindex.
// The live home page is indexed today, so a noindex header there would drop it from search results.
const indexable = process.env.CF_PAGES_BRANCH === "main" || process.env.NOVAKIDZ_INDEXABLE === "1";
const run = (cmd) => execSync(cmd, { cwd: app, stdio: "inherit" });

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

// 1. The existing public site, same allowlist as main.
for (const file of ["index.html", "404.html", "privacy.html", "robots.txt", "sitemap.xml"]) cpSync(path.join(root, file), path.join(output, file));
for (const file of ["banner-ar.jpg", "banner-id.png", "nova-mascot.png", "nova-star-logo.svg", "og-card.svg"]) {
  cpSync(path.join(root, "assets", file), path.join(output, "assets", file));
}
cpSync(path.join(root, "content", "home.json"), path.join(output, "content", "home.json"));

// 2. Static export of the learning app.
run("node --version");
run("npm ci --no-audit --no-fund");
writeFileSync(path.join(app, "next.config.mjs"), 'export default { output: "export" };\n');
run("npx vinext build");
const exported = path.join(app, ".cloudflare", "output", "v1", "workers", "default", "assets");

const allowed = ["_next/static"];
for (const locale of LAUNCH_LOCALES) for (const page of LAUNCH_PAGES) allowed.push(`${locale}/${page}.html`, `${locale}/${page}.txt`);
for (const item of allowed) {
  const from = path.join(exported, item);
  if (!existsSync(from)) throw new Error(`allowlisted file missing from export: ${item}`);
  cpSync(from, path.join(output, item), { recursive: true });
}
const staticPatterns = [/^chunks\/[\w-]+\.js$/, /^css\/[\w-]+\.css$/, /^[0-9a-f-]{36}\/_(buildManifest|ssgManifest)\.js$/];
const staticFiles = [];
const walkStatic = (dir) => { for (const n of readdirSync(dir)) { const p = path.join(dir, n); statSync(p).isDirectory() ? walkStatic(p) : staticFiles.push(path.relative(path.join(output, "_next", "static"), p).split(path.sep).join("/")); } };
walkStatic(path.join(output, "_next", "static"));
const unexpected = staticFiles.filter((f) => !staticPatterns.some((re) => re.test(f)));
if (unexpected.length) throw new Error(`unexpected files in _next/static: ${unexpected.join(", ")}`);

// 3. Guard: no trimmed language or page may be referenced by the published app pages.
for (const locale of LAUNCH_LOCALES) for (const page of LAUNCH_PAGES) {
  const html = readFileSync(path.join(output, locale, `${page}.html`), "utf8");
  for (const [, target] of html.matchAll(/href="\/([a-z]{2}\/[a-z]+)"/g)) {
    const [l, pg] = target.split("/");
    if (!LAUNCH_LOCALES.includes(l) || !LAUNCH_PAGES.includes(pg)) throw new Error(`${locale}/${page}.html links to an unpublished page: ${target}`);
  }
}

// 4. Headers: vinext's own, then noindex for previews.
const vinextHeaders = path.join(exported, "_headers");
let headers = existsSync(vinextHeaders) ? readFileSync(vinextHeaders, "utf8").trimEnd() : "";
if (!indexable) headers = `${headers}\n\n/*\n  X-Robots-Tag: noindex, nofollow\n`.trimStart();
if (headers) writeFileSync(path.join(output, "_headers"), headers);

const files = [];
const walk = (dir) => { for (const n of readdirSync(dir)) { const p = path.join(dir, n); statSync(p).isDirectory() ? walk(p) : files.push(path.relative(output, p)); } };
walk(output);
console.log(`Beta site (${indexable ? "INDEXABLE" : "noindex preview"}): ${files.length} files\n${files.sort().join("\n")}`);
