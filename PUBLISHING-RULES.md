# Publishing rules for stepsyenglish.com

Short version: nothing reaches the site except through `publish.mjs`, run from `/downloads/repo`,
on a clean commit, with every check green. If a check fails, nothing goes live.

## The six rules

1. **One source.** `/downloads/repo` (git) is the only thing ever published. No fetched copy of the
   live site, no second tree, no "canonical" folder. `publish.mjs` refuses to run from anywhere else.
2. **Snapshot to Drive after every successful publish.** Step 7 of `publish.mjs` tars the master and
   uploads it to the "STEPSY" Drive folder, so the code never exists only in one agent's workspace.
3. **Pre-publish tree check.** Before deploying, `publish.mjs` compares every file in the commit with
   the bytes on disk (`git hash-object` vs `git rev-parse HEAD:path`), and refuses if anything differs,
   is missing, or is uncommitted.
4. **Post-publish byte check.** After deploying it fetches every changed file from
   https://stepsyenglish.com with `Cache-Control: no-cache` and compares SHA-256 with the repo. Any
   mismatch = immediate rollback to the previous production deployment, and the run fails.
5. **Behaviour check.** `checks.mjs` runs after the post-check: one entry per fixed item in
   `checks.json`. A FAIL rolls back. Entries marked MANUAL need a sign-in or a click; they are printed
   and must be proven with a screenshot before the item is called done.
6. **This file.** Anyone publishing follows these steps; nobody rediscovers them.

## Exact commands

    # 1. work in the repo only
    cd /downloads/repo
    git status                     # must be clean
    git commit -am "what changed"  # one change per commit

    # 2. get the token into the environment (never on the command line, never in git)
    tools vault write-file --name "Cloudflare token v2" --path /tmp/cf.token
    export CF_API_TOKEN="$(cat /tmp/cf.token)"; rm -f /tmp/cf.token

    # 3. dry run first: guard + precheck + changed-file list, no deploy
    node publish.mjs --message "what changed" --dry

    # 4. publish (deploy -> postcheck -> behaviour check -> Drive snapshot)
    node publish.mjs --message "what changed"

    # 5. checks on their own, any time
    node checks.mjs

## If a publish fails

- Exit 2: refused before deploying (dirty tree, wrong directory, bytes not in the commit). Nothing shipped.
- Exit 3: post-publish byte mismatch. The script has already rolled back. Do not retry blindly: find
  out which file the CDN served differently.
- Exit 4: behaviour check failed. The script has already rolled back. Fix, then republish.

## Adding a fixed item to the check

Add one line to `checks.json`:

    {"kind":"marker","item":"short name","path":"/file.js","marker":"string that must be in the live file"}
    {"kind":"hash","item":"short name","path":"/file.js"}
    {"kind":"manual","item":"short name","steps":"how a person proves it on screen"}

## What this replaced, and why

The old path built from `/downloads/portal-canonical` with a compressed two-file driver. That copy
drifted from the real tree, and the 16:10 deploy on 13 Dec shipped 32 older front-end files over
today's fixes. Every rule above exists to make that impossible: the bytes now come from the commit,
and the live site is compared back against it after every deploy.
