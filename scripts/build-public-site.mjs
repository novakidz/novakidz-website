// EDUCATOR PREVIEW BRANCH ONLY (educator-preview). Never merge.
// Owner-approved 18 Dec 2026. Cloudflare Pages runs this file for every branch build; on this
// branch it publishes an allowlisted static export of the Stage 9B app (commit 6163d64) as an
// Access-protected preview. No Pages Functions, no Workers, no server code, no Cloudflare settings change.
import { execSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const app = path.join(root, "poc", "nextjs-vinext");
const output = path.join(root, "public-site");
const run = (cmd) => execSync(cmd, { cwd: app, stdio: "inherit" });

run("node --version");
run("npm ci --no-audit --no-fund");
// Static export, for this preview only (not part of the app's own config).
writeFileSync(path.join(app, "next.config.mjs"), 'export default { output: "export" };\n');
run("npx vinext build");

const exported = path.join(app, ".cloudflare", "output", "v1", "workers", "default", "assets");
if (!existsSync(path.join(exported, "en", "play.html"))) throw new Error(`static export not found at ${exported}`);

rmSync(output, { recursive: true, force: true });

// Allowlist (ChatGPT reviews, 18 Dec). Pages are listed file by file: the learning routes, their
// client-navigation payloads (.txt) and the 404 page. _next/static is allowed as a DIRECTORY,
// because its file names are content hashes that change every build; its contents are limited by
// pattern below (chunks/*.js, css/*.css, <buildId>/_buildManifest.js and _ssgManifest.js).
// Left out: engineering test pages (runtime-check, streaming), the admin concept pages, the
// non-locale duplicates and build manifests. A missing allowlisted file fails the build.
const allowed = ["404.html", "_next/static"];
for (const locale of ["en", "id", "ar"]) {
  for (const route of ["play", "parents", "platform"]) allowed.push(`${locale}/${route}.html`, `${locale}/${route}.txt`);
}
for (const item of allowed) {
  const from = path.join(exported, item);
  if (!existsSync(from)) throw new Error(`allowlisted file missing from export: ${item}`);
  cpSync(from, path.join(output, item), { recursive: true });
}
// _next/static may hold only these generated file kinds; anything else fails the build.
const staticPatterns = [/^chunks\/[\w-]+\.js$/, /^css\/[\w-]+\.css$/, /^[0-9a-f-]{36}\/_(buildManifest|ssgManifest)\.js$/];
const staticFiles = [];
const walkStatic = (dir) => { for (const n of readdirSync(dir)) { const p = path.join(dir, n); statSync(p).isDirectory() ? walkStatic(p) : staticFiles.push(path.relative(path.join(output, "_next", "static"), p).split(path.sep).join("/")); } };
walkStatic(path.join(output, "_next", "static"));
const unexpected = staticFiles.filter((f) => !staticPatterns.some((re) => re.test(f)));
if (unexpected.length) throw new Error(`unexpected files in _next/static: ${unexpected.join(", ")}`);

// The shared nav and the Platform cards link to the Admin concept page, which this preview does not
// publish. Hide those links with a preview-only CSS rule (visual only: the HTML React hydrates is
// unchanged, and a hidden link is not prefetched). The merged app code is not modified.
const cssDir = path.join(output, "_next", "static", "css");
for (const css of readdirSync(cssDir)) {
  const file = path.join(cssDir, css);
  writeFileSync(file, `${readFileSync(file, "utf8")}\n/* educator-preview only: Admin is not published */\na[href$="/admin"]{display:none!important}\n`);
}

const vinextHeaders = path.join(exported, "_headers");
if (existsSync(vinextHeaders)) cpSync(vinextHeaders, path.join(output, "_headers"));

// Open the preview on the Play area; keep it out of search engines even if Access were removed.
writeFileSync(path.join(output, "_redirects"), "/ /en/play 302\n");
const headersPath = path.join(output, "_headers");
const existing = existsSync(headersPath) ? readFileSync(headersPath, "utf8") : "";
console.log(`--- vinext _headers ---\n${existing || "(none)"}\n---`);
writeFileSync(headersPath, `${existing.trimEnd()}\n\n/*\n  X-Robots-Tag: noindex, nofollow\n`.trimStart());

const files = [];
const walk = (dir) => { for (const n of readdirSync(dir)) { const p = path.join(dir, n); statSync(p).isDirectory() ? walk(p) : files.push(path.relative(output, p)); } };
walk(output);
console.log(`Educator preview: ${files.length} files\n${files.sort().join("\n")}`);
