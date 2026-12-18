import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "public-site");

const publicFiles = ["index.html", "404.html", "privacy.html", "robots.txt", "sitemap.xml"];
const publicAssets = [
  "banner-ar.jpg",
  "banner-id.png",
  "nova-mascot.png",
  "nova-star-logo.svg",
  "og-card.svg",
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of publicFiles) {
  await cp(path.join(root, file), path.join(output, file));
}

await mkdir(path.join(output, "assets"), { recursive: true });
for (const file of publicAssets) {
  await cp(
    path.join(root, "assets", file),
    path.join(output, "assets", file),
  );
}

await mkdir(path.join(output, "content"), { recursive: true });
await cp(
  path.join(root, "content", "home.json"),
  path.join(output, "content", "home.json"),
);

console.log("Built public website from the explicit allowlist.");
