import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

// Owner-approved framework storage exception (18 Dec 2026, conditional on privacy/legal review).
// The exception was verified against vinext 1.4.7 source (tag vinext@1.4.7). This test checks the
// package actually installed by `npm ci`, so any vinext upgrade forces the exception to be re-reviewed.

const vinextDir = join(process.cwd(), "node_modules", "vinext");
const allowedSessionKeys = ["__vinext_rsc_initial_reload__", "__vinext_hard_navigation_target__"];

function jsFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return jsFiles(path);
    return /\.(m|c)?js$/.test(name) ? [path] : [];
  });
}

test("installed vinext is the version the storage exception was verified against", () => {
  const pkg = JSON.parse(readFileSync(join(vinextDir, "package.json"), "utf8")) as { version: string };
  expect(pkg.version, "re-review the framework storage exception before changing vinext").toBe("1.4.7");
});

test("installed vinext uses no browser storage beyond its documented sessionStorage flags", () => {
  const files = jsFiles(join(vinextDir, "dist"));
  expect(files.length).toBeGreaterThan(0);
  const otherStorage: string[] = [];
  const sessionLines: string[] = [];
  const literalKeys = new Set<string>();
  for (const file of files) {
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, index) => {
      const where = `${file.slice(vinextDir.length + 1)}:${index + 1}`;
      // Browser Cookie Store API only (window./globalThis./self. prefix or a bare cookieStore.get/set/...
      // call); vinext's server-side next/headers shim has an unrelated local variable named cookieStore.
      if (/\blocalStorage\b|\bindexedDB\b|document\.cookie|\b(?:window|globalThis|self)\.cookieStore\b|(?<![\w.$])cookieStore\.(?:get|getAll|set|delete)\(/.test(line)) otherStorage.push(`${where} ${line.trim().slice(0, 160)}`);
      if (/sessionStorage/.test(line)) sessionLines.push(`${where} ${line.trim().slice(0, 160)}`);
      for (const match of line.matchAll(/sessionStorage\.(?:setItem|getItem|removeItem)\(\s*["'`]([^"'`]+)["'`]/g)) literalKeys.add(match[1]);
    });
  }
  // Evidence for reviewers: every line of the installed package that mentions sessionStorage.
  console.log(`[framework-storage] vinext dist lines mentioning sessionStorage (${sessionLines.length}):\n${sessionLines.join("\n")}`);
  expect(otherStorage, "localStorage, IndexedDB, cookieStore or document.cookie in vinext").toEqual([]);
  const allSource = files.map((file) => readFileSync(file, "utf8")).join("\n");
  for (const key of allowedSessionKeys) expect(allSource, `documented key ${key}`).toContain(key);
  // Keys passed as string literals must be documented ones ("__next" is the Pages Router
  // scroll-restoration probe, which these App Router pages do not load; see the runtime probes).
  expect([...literalKeys].filter((key) => !allowedSessionKeys.includes(key) && key !== "__next")).toEqual([]);
});
