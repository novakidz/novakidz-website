// EDUCATOR PREVIEW BRANCH ONLY (preview/educator-rc). Never merge.
// Owner-approved 18 Dec 2026. Cloudflare Pages runs this file for every branch build; on this
// branch it publishes a static export of the Stage 9B app (commit 6163d64) as an Access-protected
// preview. No Pages Functions, no Workers, no server code, no Cloudflare settings change.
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
cpSync(exported, output, { recursive: true });

// Build metadata that should not be served.
for (const name of [".vite", "vinext-client-reference-sources.json", ".assetsignore"]) {
  rmSync(path.join(output, name), { recursive: true, force: true });
}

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
