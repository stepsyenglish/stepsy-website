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

/* A script that another script loads by name cannot be reached by the HTML rewrite. Give it the
   same ?v= so the long cache cannot hold an old copy: header-bar.v1.js loads the logo that way. */
for (const [key, url] of [['logo.v3.js', '/logo.v3.js']]) {
  const h = hash.get(key);
  if (!h) continue;
  for (const [rel] of hash) {
    if (extname(rel) !== '.js') continue;
    const p = join(root, rel);
    const before = readFileSync(p, 'utf8');
    const re = new RegExp(`(['"])${url.replace(/[.]/g, '\\.')}(\\?v=[\\w.-]+)?\\1`, 'g');
    const after = before.replace(re, (m, q) => `${q}${url}?v=${h}${q}`);
    if (after !== before) {
      writeFileSync(p, after);
      hash.set(rel, createHash('sha256').update(after).digest('hex').slice(0, 8));
    }
  }
}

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
  /* A reference written without ?v= never gets one, so a file that is edited later keeps
     serving its old cached copy to anyone who already has it. Give every local asset a hash
     too - unless the page is asking for a URL it builds itself (no src/href, no match). */
  const withHash = after.replace(/((?:src|href)\s*=\s*["'])((?!https?:|\/\/|data:|#)[^"'?]+\.(?:js|css|woff2|png|jpg|svg|webp))(["'])/g, (m, pre, file, post) => {
    const key = file.startsWith('/')
      ? file.slice(1)
      : posix.normalize(base === '.' ? file : posix.join(base, file));
    const h = hash.get(key);
    return h ? `${pre}${file}?v=${h}${post}` : m;
  });
  if (withHash !== before) { writeFileSync(p, withHash); changed++; }
}

for (const [file, h] of [...hash].sort()) console.log(`${h}  ${file}`);
console.log(`\n${pages.length} pages scanned (${pages.filter((p) => p.includes('/')).length} inside folders), ${changed} rewritten, ${hash.size} assets hashed.`);
