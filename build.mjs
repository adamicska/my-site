import { mkdir, writeFile, cp, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { site } from "./site.config.mjs";
import { base } from "./src/layouts/base.mjs";
import { work } from "./src/content/work.mjs";
import { caseStudyPage } from "./src/pages/case-study.mjs";

import home from "./src/pages/home.mjs";
import audit from "./src/pages/audit.mjs";
import services from "./src/pages/services.mjs";
import workIndex from "./src/pages/work-index.mjs";
import about from "./src/pages/about.mjs";
import contact from "./src/pages/contact.mjs";
import checklist from "./src/pages/checklist.mjs";
import notFound from "./src/pages/not-found.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");

const pages = [
  home,
  audit,
  services,
  workIndex,
  about,
  contact,
  checklist,
  ...work.map(caseStudyPage),
  notFound,
];

function outputPath(page) {
  if (page.file) return path.join(dist, page.file);
  if (page.path === "/") return path.join(dist, "index.html");
  const clean = page.path.replace(/^\//, "").replace(/\/$/, "");
  return path.join(dist, clean, "index.html");
}

async function copyDir(from, to) {
  if (!existsSync(from)) return;
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from)) {
    const src = path.join(from, entry);
    const dest = path.join(to, entry);
    const s = await stat(src);
    if (s.isDirectory()) await copyDir(src, dest);
    else await cp(src, dest);
  }
}

async function main() {
  await mkdir(dist, { recursive: true });

  for (const page of pages) {
    const html = base({
      path: page.path,
      title: page.title,
      description: page.description,
      body: page.body,
      jsonLd: page.jsonLd || [],
    });
    const file = outputPath(page);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html, "utf8");
    console.log(`  ${page.file || page.path}`);
  }

  // assets
  await mkdir(path.join(dist, "styles"), { recursive: true });
  await cp(path.join(root, "src/styles/global.css"), path.join(dist, "styles/global.css"));
  await copyDir(path.join(root, "public"), dist);

  // sitemap
  const urls = pages
    .filter((p) => !p.file)
    .map((p) => `  <url><loc>${new URL(p.path, site.url).href}</loc></url>`)
    .join("\n");
  await writeFile(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    "utf8"
  );

  await writeFile(
    path.join(dist, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
    "utf8"
  );

  console.log(`\nBuilt ${pages.length} pages → dist/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
