import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "dist");
const port = Number(process.env.PORT || 4321);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
};

async function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const candidate = path.join(root, clean);
  if (candidate !== root && !candidate.startsWith(root + path.sep)) return null;
  try {
    const s = await stat(candidate);
    if (s.isDirectory()) return path.join(candidate, "index.html");
    return candidate;
  } catch {
    if (!path.extname(clean)) {
      try {
        const alt = path.join(root, clean, "index.html");
        await stat(alt);
        return alt;
      } catch {}
    }
    return null;
  }
}

createServer(async (req, res) => {
  const file = await resolve(req.url || "/");
  if (!file) {
    res.writeHead(404, { "content-type": types[".html"] });
    try {
      res.end(await readFile(path.join(root, "404.html")));
    } catch {
      res.end("Not found");
    }
    return;
  }
  const ext = path.extname(file);
  res.writeHead(200, { "content-type": types[ext] || "application/octet-stream" });
  res.end(await readFile(file));
}).listen(port, () => {
  console.log(`Preview: http://localhost:${port}`);
});
