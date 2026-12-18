// TEST ONLY. Serves a static export the way Cloudflare Pages does: /x -> x, x.html or x/index.html.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = process.argv[2];
const port = Number(process.argv[3] ?? 4173);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".rsc": "text/x-component", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".png": "image/png", ".woff2": "font/woff2" };
const isFile = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const clean = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  const base = join(root, clean);
  for (const candidate of [base, `${base}.html`, join(base, "index.html")]) {
    if (await isFile(candidate)) {
      res.writeHead(200, { "content-type": types[extname(candidate)] ?? "application/octet-stream" });
      res.end(await readFile(candidate));
      console.log(`200 ${url.pathname}`);
      return;
    }
  }
  console.log(`404 ${url.pathname}`);
  res.writeHead(404, { "content-type": "text/plain" });
  res.end("not found");
}).listen(port, "127.0.0.1", () => console.log(`serving ${root} on ${port}`));
