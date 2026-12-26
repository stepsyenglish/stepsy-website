#!/usr/bin/env node
// build-sitemap.mjs - rewrite sitemap.xml <lastmod> from the last commit that touched each page.
//
// Why: the dates were hand-maintained, so they drifted. A sitemap that claims a page changed on
// 2026-12-20 while the page changed today teaches search engines to ignore <lastmod> altogether.
// Here the date comes from git, so it cannot drift.
//
// Only pages listed below are published. Anything behind sign-in stays out (see robots.txt).
import { execFileSync } from "node:child_process";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://stepsyenglish.com";

// path -> { file: source page, changefreq, priority }
const PAGES = [
  { path: "/", file: "index.html", changefreq: "weekly", priority: "1.0" },
  { path: "/level-test", file: "level-test.html", changefreq: "monthly", priority: "0.9" },
  { path: "/placement", file: "placement.html", changefreq: "monthly", priority: "0.9" },
  { path: "/level-test-en", file: "level-test-en.html", changefreq: "monthly", priority: "0.9" },
  { path: "/learn-english-online", file: "learn-english-online.html", changefreq: "monthly", priority: "0.9" },
  { path: "/join", file: "join.html", changefreq: "monthly", priority: "0.8" },
  { path: "/legal", file: "legal.html", changefreq: "yearly", priority: "0.3" },
  { path: "/policy", file: "policy.html", changefreq: "yearly", priority: "0.3" },
  { path: "/policy-en", file: "policy-en.html", changefreq: "yearly", priority: "0.3" },
  { path: "/about", file: "about.html", changefreq: "monthly", priority: "0.8" },
  { path: "/ielts", file: "ielts.html", changefreq: "monthly", priority: "0.9" },
];

const today = new Date().toISOString().slice(0, 10);

function norm(text) {
  // ?v=<hash> bumps rewrite every page on every deploy; they are not a content change.
  return (text || "").replace(/\?v=[0-9a-f]{6,}/g, "?v=HASH").replace(/\r\n/g, "\n");
}

function show(rev, file) {
  try {
    return execFileSync("git", ["-C", REPO, "show", `${rev}:${file}`], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 32 * 1024 * 1024,
    });
  } catch {
    return null;
  }
}

// The newest commit whose change to this page was more than an asset-hash bump.
function lastContentChange(file) {
  let log;
  try {
    log = execFileSync("git", ["-C", REPO, "log", "-n", "40", "--format=%H %cs", "--", file], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
  if (!log) return null;
  const rows = log.split("\n").map((l) => l.trim().split(" "));
  for (const [rev, date] of rows) {
    const after = show(rev, file);
    const before = show(`${rev}^`, file);
    if (before === null) return date > today ? today : date; // the commit that added the page
    if (norm(after) !== norm(before)) return date > today ? today : date;
  }
  const oldest = rows[rows.length - 1][1];
  return oldest > today ? today : oldest;
}

// fall back to the date already in the file, so a git-less checkout keeps a sane sitemap
function previousDate(path) {
  const f = resolve(REPO, "sitemap.xml");
  if (!existsSync(f)) return today;
  const xml = readFileSync(f, "utf8");
  const m = xml.match(new RegExp(`<loc>${SITE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>\\s*<lastmod>([^<]+)</lastmod>`));
  return m ? m[1] : today;
}

const missing = [];
const rows = PAGES.map((p) => {
  if (!existsSync(resolve(REPO, p.file))) missing.push(p.file);
  const lastmod = lastContentChange(p.file) || previousDate(p.path);
  return { ...p, lastmod };
});
if (missing.length) {
  console.error(`build-sitemap: source page(s) not found: ${missing.join(", ")}`);
  process.exit(1);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows
  .map(
    (r) => `  <url>
    <loc>${SITE}${r.path}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(resolve(REPO, "sitemap.xml"), xml);
console.log(`sitemap.xml: ${rows.length} urls, lastmod ${rows.map((r) => r.lastmod).sort()[0]}..${rows.map((r) => r.lastmod).sort().slice(-1)[0]}`);
