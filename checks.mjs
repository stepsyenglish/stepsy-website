#!/usr/bin/env node
/* checks.mjs - the behaviour check that runs after every publish.
   One entry per fixed item. FAIL (exit 1) means the publish is rolled back.
   kind=marker : the live file at `path` must contain `marker`
   kind=hash   : the live bytes at `path` must equal the repo file
   kind=manual : needs a sign-in or a click; printed, never blocks */
import fs from 'node:fs';
import crypto from 'node:crypto';

const BASE = 'https://stepsyenglish.com';
const checks = JSON.parse(fs.readFileSync(new URL('./checks.json', import.meta.url)));
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
let bad = 0;
const rows = [];
for (const c of checks) {
  if (c.kind === 'manual') { rows.push(['MANUAL', c.item, c.steps]); continue; }
  const r = await fetch(BASE + c.path + '?__cb=' + Math.random().toString(36).slice(2), { headers: { 'Cache-Control': 'no-cache' } });
  if (!r.ok) { rows.push(['FAIL', c.item, 'HTTP ' + r.status + ' ' + c.path]); bad++; continue; }
  const buf = Buffer.from(await r.arrayBuffer());
  if (c.kind === 'marker') {
    const ok = buf.toString('utf8').includes(c.marker);
    rows.push([ok ? 'PASS' : 'FAIL', c.item, ok ? c.marker : 'missing marker in ' + c.path]);
    if (!ok) bad++;
  } else {
    const ok = sha(buf) === sha(fs.readFileSync('/downloads/repo' + c.path));
    rows.push([ok ? 'PASS' : 'FAIL', c.item, ok ? 'live == repo' : 'live differs from repo']);
    if (!ok) bad++;
  }
}
for (const [s, i, d] of rows) console.log(s.padEnd(6) + ' | ' + i.padEnd(44) + ' | ' + d);
console.log('\n' + (bad ? bad + ' FAILED' : 'all mechanical checks passed') + ' (' + rows.filter(r => r[0] === 'MANUAL').length + ' manual)');
process.exit(bad ? 1 : 0);
