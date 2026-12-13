#!/usr/bin/env node
/* publish.mjs - the ONLY way anything reaches stepsyenglish.com.
   Rules and commands: PUBLISHING-RULES.md in this repo.
   Usage: CF_API_TOKEN=... node publish.mjs --message "what changed"
          CF_API_TOKEN=... node publish.mjs --message "..." --dry   (everything except the deploy)
   Order: source guard -> precheck -> deploy -> postcheck (live bytes) -> behaviour check -> Drive snapshot.
   Any failure after the deploy = automatic rollback + non-zero exit. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const ACCT = '9ddfeeb93433d19b0bae8b257fb3fc98';
const PROJ = 'stepsy';
const REPO = '/downloads/repo';
const BASE = 'https://stepsyenglish.com';
const DRIVE_PARENT = '128Uu1aZx7PnrI3DmdeSH23chYG79UU5r'; // Drive folder "STEPSY/Website" on mostafaredda23@gmail.com
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const msg = arg('--message', 'publish from repo');
const dry = argv.includes('--dry');
const token = process.env.CF_API_TOKEN;
const fail = (m) => { console.error('\nREFUSED: ' + m); process.exit(2); };
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
/* Pages validates the manifest hash against md5 of the file: a sha256 manifest makes the
   deployment serve 500s (proved on the preview branch 13 Dec: sha256 500, md5 200, both protocols) */
const md5hex = (b) => crypto.createHash('md5').update(b).digest('hex');
const api = (p, o = {}) => fetch('https://api.cloudflare.com/client/v4' + p, { ...o, headers: { Authorization: 'Bearer ' + token, ...(o.headers || {}) } });

if (!token) fail('missing CF_API_TOKEN in environment');

/* ---- 1. source guard: the repo is the only source ---- */
if (process.cwd() !== REPO) fail('must run from ' + REPO + ' (you are in ' + process.cwd() + ')');
const dirty = execSync('git status --porcelain', { cwd: REPO }).toString().trim();
if (dirty) fail('working tree is not clean - commit first:\n' + dirty);
const head = execSync('git rev-parse HEAD', { cwd: REPO }).toString().trim();
const subject = execSync('git log -1 --pretty=%s', { cwd: REPO }).toString().trim();

/* ---- 2. file list comes from the commit, bytes come from the worktree ---- */
const listed = execSync('git ls-tree -r HEAD', { cwd: REPO }).toString().trim().split('\n')
  .map((l) => { const m = /^\d+ blob [0-9a-f]+\t(.+)$/.exec(l); return m ? m[1] : null; })
  .filter(Boolean);
/* repo-only files: never published to the site */
const EXCLUDE = [/^publish\.mjs$/, /^preview-test\.mjs$/, /^promote\.mjs$/, /^checks\.json$/, /^checks\.mjs$/, /^checks\.json$/, /^PUBLISHING-RULES\.md$/, /^NOTES-.*\.md$/, /^\./, /^README\.md$/, /^tools\//];
const files = [];
for (const p of listed) {
  if (EXCLUDE.some((re) => re.test(p))) continue;
  const abs = path.join(REPO, p);
  if (!fs.existsSync(abs)) fail('in the commit but missing on disk: ' + p);
  const buf = fs.readFileSync(abs);
  const blob = execSync('git rev-parse HEAD:' + JSON.stringify(p), { cwd: REPO }).toString().trim();
  if (blob !== execSync('git hash-object ' + JSON.stringify(abs), { cwd: REPO }).toString().trim())
    fail('on-disk bytes differ from the commit: ' + p);
  files.push({ p: '/' + p, buf, hash: md5hex(buf) });
}
console.log('precheck: ' + files.length + ' files match commit ' + head.slice(0, 7) + ' (' + subject + ')');

/* ---- 3. what changed: compare the repo with what the live site actually serves ---- */
/* the Pages API per-path hash is not a content hash we can reproduce, so the diff is
   done against the served bytes, which is the only thing that matters anyway. */
const deps = await (await api('/accounts/' + ACCT + '/pages/projects/' + PROJ + '/deployments?per_page=25')).json();
/* the newest production deployment is not necessarily the one serving: after a rollback the
   bad deployment can still sit at the top, so pick the newest one that actually answers */
let liveDep = null;
for (const d of (deps.result || []).filter((x) => x.environment === 'production')) {
  try {
    const probe = await fetch(d.url + '/?__probe=' + Math.random().toString(36).slice(2));
    if (probe.status < 500) { liveDep = d; break; }
  } catch (e) { /* try the next one */ }
}
if (!liveDep) fail('cannot read the live production deployment - token problem? refusing to publish blind');
function assetUrl(p) {
  /* fetch the URL the page actually references: js/css carry a content version, which is
     what the browser asks for and what the edge keys on */
  const cb = '?__cb=' + Math.random().toString(36).slice(2);
  if (/\.(js|css)$/.test(p)) {
    const v = crypto.createHash('md5').update(fs.readFileSync(path.join(REPO, p.slice(1)))).digest('hex').slice(0, 8);
    return BASE + p + '?v=' + v + '&' + cb.slice(1);
  }
  return BASE + p + cb;
}
async function liveSha(p) {
  let last = null;
  for (let i = 0; i < 2; i++) {
    const r = await fetch(assetUrl(p), { headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' } });
    if (!r.ok) { last = null; continue; }
    last = sha(Buffer.from(await r.arrayBuffer()));
    if (last === crypto.createHash('sha256').update(fs.readFileSync(path.join(REPO, p.slice(1)))).digest('hex')) return last;
  }
  return last;
}
const changed = [];
for (let i = 0; i < files.length; i += 12) {
  const slice = files.slice(i, i + 12);
  const got = await Promise.all(slice.map((f) => liveSha(f.p)));
  slice.forEach((f, j) => { if (got[j] !== sha(f.buf)) changed.push(f.p); });
}
console.log('changed vs live (' + liveDep.short_id + '): ' + (changed.length ? changed.join(', ') : 'nothing'));
if (!changed.length && !dry) { console.log('nothing to publish'); process.exit(0); }

/* ---- 3b. asset versions: a changed asset gets a new ?v= in every HTML that references it,
   otherwise the CDN and browsers keep serving the old copy (13 Dec: postcheck caught exactly this) ---- */
{
  const md5 = (b) => crypto.createHash('md5').update(b).digest('hex');
  const assets = changed.filter((p) => /\.(js|css)$/.test(p));
  let touched = [];
  for (const a of assets) {
    const name = path.basename(a);
    const ver = md5(fs.readFileSync(path.join(REPO, a))).slice(0, 8);
    for (const h of files.filter((f) => f.p.endsWith('.html'))) {
      const abs = path.join(REPO, h.p.slice(1));
      const src = fs.readFileSync(abs, 'utf8');
      const re = new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=([0-9a-f]{8})', 'g');
      let hit = false;
      const out = src.replace(re, (m, old) => { if (old === ver) return m; hit = true; return name + '?v=' + ver; });
      if (hit) { fs.writeFileSync(abs, out); touched.push(h.p); }
    }
  }
  if (touched.length) {
    console.log('bumped asset versions in: ' + touched.join(', '));
    execSync('git add -A && git commit -q -m "auto: asset versions for ' + assets.map((a) => path.basename(a)).join(', ') + '"', { cwd: REPO });
    process.exit(9); /* re-run so the new commit is the one that publishes */
  }
}

if (dry) { console.log('dry run: stopping before deploy'); process.exit(0); }

/* ---- 4. deploy ---- */
const fd = new FormData();
const manifest = {};
for (const f of files) { manifest[f.p] = f.hash; }
fd.append('manifest', JSON.stringify(manifest));
fd.append('commit_message', msg + ' [repo ' + head.slice(0, 7) + ']');
for (const f of files) fd.append(f.p, new Blob([f.buf]), f.p);
const dep = await api('/accounts/' + ACCT + '/pages/projects/' + PROJ + '/deployments', { method: 'POST', body: fd });
const depJson = await dep.json();
if (!depJson.success) fail('deploy rejected: ' + JSON.stringify(depJson.errors || depJson));
const newId = depJson.result.id;
console.log('deployed ' + depJson.result.short_id + ' (' + newId + ')');

/* ---- 5. postcheck: the live bytes of every changed file must equal the repo ---- */
async function liveCheck() {
  const bad = [];
  for (const p of changed) {
    const f = files.find((x) => x.p === p);
    let ok = false, got = '';
    for (let i = 0; i < 6 && !ok; i++) {
      const r = await fetch(assetUrl(p), { headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' }, redirect: 'follow' });
      if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); got = sha(b); ok = got === sha(f.buf); }
      else if (r.status >= 300 && r.status < 400) { ok = true; got = 'redirect'; }
      if (!ok) await new Promise((s) => setTimeout(s, 10000));
    }
    if (!ok) bad.push(p + ' live=' + got.slice(0, 12) + ' repo=' + sha(f.buf).slice(0, 12));
  }
  return bad;
}
const bad = await liveCheck();
if (bad.length) {
  console.error('POSTCHECK FAILED:\n' + bad.join('\n'));
  if (liveDep) {
    const rb = await api('/accounts/' + ACCT + '/pages/projects/' + PROJ + '/deployments/' + liveDep.id + '/rollback', { method: 'POST' });
    console.error('rolled back to ' + liveDep.short_id + ': ' + ((await rb.json()).success ? 'ok' : 'ROLLBACK FAILED'));
  }
  process.exit(3);
}
console.log('postcheck: live bytes equal the repo for all ' + changed.length + ' changed files');

/* ---- 6. behaviour check ---- */
try {
  execSync('node checks.mjs', { cwd: REPO, stdio: 'inherit' });
} catch (e) {
  console.error('BEHAVIOUR CHECK FAILED - rolling back');
  if (liveDep) await api('/accounts/' + ACCT + '/pages/projects/' + PROJ + '/deployments/' + liveDep.id + '/rollback', { method: 'POST' });
  process.exit(4);
}

/* ---- 7. snapshot the master to Drive ---- */
const ts = new Date().toISOString().replace(/[:.]/g, '-');
const snap = '/downloads/repo-snapshot-' + head.slice(0, 7) + '-' + ts + '.tar.gz';
execSync('tar czf ' + snap + ' -C ' + path.dirname(REPO) + ' ' + path.basename(REPO));
try {
  const out = execSync('tools google-drive upload --file-path ' + snap + ' --name ' + JSON.stringify(path.basename(snap)) + ' --parent-id ' + DRIVE_PARENT + ' --json', { cwd: REPO }).toString();
  const j = JSON.parse(out);
  console.log('snapshot on Drive: ' + (j.file && j.file.web_view_link));
} catch (e) { console.error('snapshot upload failed (publish already verified): ' + e.message); }
console.log('DONE ' + depJson.result.short_id);
