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

// Explicit allowlist (ChatGPT review, 18 Dec): only the learning routes, their client-navigation
// payloads (.txt), the 404 page and the static JS/CSS. Everything else in the export is left out,
// including engineering test pages (runtime-check, streaming), the admin concept pages, the
// non-locale duplicates and build manifests. A missing allowlisted file fails the build.
const allowed = ["404.html", "_next"];
for (const locale of ["en", "id", "ar"]) {
  for (const route of ["play", "parents", "platform"]) allowed.push(`${locale}/${route}.html`, `${locale}/${route}.txt`);
}
for (const item of allowed) {
  const from = path.join(exported, item);
  if (!existsSync(from)) throw new Error(`allowlisted file missing from export: ${item}`);
  cpSync(from, path.join(output, item), { recursive: true });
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
