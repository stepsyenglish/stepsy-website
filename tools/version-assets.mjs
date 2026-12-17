#!/usr/bin/env node
/* Rewrites every ?v= in every HTML page to a short hash of the file it points at - root pages
   and pages inside folders alike (chat/index.html resolves ./chat-new.v1.js next to itself).
   Same bytes -> same hash, so running it twice changes nothing. Run before every deploy. */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, dirname, posix } from 'node:path';

const root = process.cwd();
const exts = new Set(['.js', '.css', '.woff2', '.png', '.jpg', '.svg', '.webp']);
const hash = new Map();
const pages = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.wrangler' || name === '.git') continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { walk(p); continue; }
    const rel = p.slice(root.length + 1).replace(/\\/g, '/');
    if (extname(name) === '.html') { pages.push(rel); continue; }
    if (!exts.has(extname(name))) continue;
    hash.set(rel, createHash('sha256').update(readFileSync(p)).digest('hex').slice(0, 8));
  }
}
walk(root);

let changed = 0;
for (const rel of pages) {
  const p = join(root, rel);
  const base = dirname(rel);
  const before = readFileSync(p, 'utf8');
  const after = before.replace(/([\w./-]+\.(?:js|css|woff2|png|jpg|svg|webp))\?v=[\w.-]+/g, (m, file) => {
    const key = file.startsWith('/')
      ? file.slice(1)
      : posix.normalize(base === '.' ? file : posix.join(base, file));
    const h = hash.get(key);
    return h ? `${file}?v=${h}` : m;
  });
  if (after !== before) { writeFileSync(p, after); changed++; }
}

for (const [file, h] of [...hash].sort()) console.log(`${h}  ${file}`);
console.log(`\n${pages.length} pages scanned (${pages.filter((p) => p.includes('/')).length} inside folders), ${changed} rewritten, ${hash.size} assets hashed.`);
