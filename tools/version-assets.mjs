#!/usr/bin/env node
/* Rewrites every ?v= in the HTML to a short hash of the file it points at.
   Same bytes -> same hash, so running it twice changes nothing. Run before every deploy. */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = process.cwd();
const exts = new Set(['.js', '.css', '.woff2', '.png', '.jpg', '.svg', '.webp']);
const hash = new Map();

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.wrangler' || name === '.git') continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { walk(p); continue; }
    if (!exts.has(extname(name))) continue;
    const rel = p.slice(root.length + 1).replace(/\\/g, '/');
    hash.set(rel, createHash('sha256').update(readFileSync(p)).digest('hex').slice(0, 8));
  }
}
walk(root);

let changed = 0, pages = 0;
for (const name of readdirSync(root)) {
  if (!name.endsWith('.html')) continue;
  const p = join(root, name);
  const before = readFileSync(p, 'utf8');
  const after = before.replace(/([\w./-]+\.(?:js|css|woff2|png|jpg|svg|webp))\?v=[\w.-]+/g, (m, file) => {
    const key = file.replace(/^\.?\//, '');
    const h = hash.get(key);
    return h ? `${file}?v=${h}` : m;
  });
  if (after !== before) { writeFileSync(p, after); changed++; }
  pages++;
}

for (const [file, h] of [...hash].sort()) console.log(`${h}  ${file}`);
console.log(`\n${pages} pages scanned, ${changed} rewritten, ${hash.size} assets hashed.`);
