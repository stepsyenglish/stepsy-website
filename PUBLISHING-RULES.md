# Publishing rules

## Source of truth for a deploy (17 Dec 2026)

The live site is built from the `live` branch of /downloads/repo, and nowhere else. Previews come
from a `preview-*` branch. `deploy-branch.sh` refuses to run from any other branch.

`master` is **retired**: it holds 33 commits that never reached the site, it is 217 commits behind
the live tree, and it does not even contain `chat-admin.html`. Deploying from it would delete the
chat admin screen and anything else added since.

To publish: `git checkout live` (or cherry-pick an approved preview onto it), then
`./deploy-branch.sh main`. The `main` argument is the Cloudflare Pages branch name, not a git branch.

# Publishing rules for stepsyenglish.com

Nothing reaches the site except through `deploy-branch.sh`, run from `/downloads/repo`, on a clean
commit, with every check green. If a check fails, nothing goes live.

## The six rules

1. **One source.** `/downloads/repo` (git) is the only thing ever published. No fetched copy of the
   live site, no second tree, no "canonical" folder. `deploy-branch.sh` builds its upload tree from
   the repo only, and repo-only files (publish tooling, notes, README) are never uploaded.
2. **Snapshot to Drive after every successful publish.** Tar the repo and upload it to the
   "STEPSY/Website" Drive folder (id 128Uu1aZx7PnrI3DmdeSH23chYG79UU5r, on mostafaredda23@gmail.com),
   so the code never exists only in one agent's workspace.
3. **Pre-publish check.** `git status` must be clean; the tree must be committed; the file count and
   the functions/ count are printed before the upload.
4. **Preview first, production second.** Deploy to the `preview-test` branch, verify the pages and
   the toggle there, and only then deploy the same commit to `main`. A 500 on a preview branch costs
   nothing; a 500 on production is his site.
5. **Post-publish check.** After deploying, the pages must return 200, the Pages Functions smoke test
   must pass (GET /api/login 405, POST /api/login 401 with the function's own JSON, GET /api/country
   200), and every changed asset must serve the repo bytes. Then `node checks.mjs`, one entry per
   fixed item. Any failure means roll back and no "done" message.
6. **This file.** Anyone publishing follows these steps; nobody rediscovers them.

## Exact commands

    # token into the environment (never on the command line, never in git)
    tools vault write-file --name "Cloudflare token v2" --key password --return-channel imessage
    export CLOUDFLARE_API_TOKEN="$(cat /home/sandbox/.vault/cloudflare-token-v2-*/password)"
    export CLOUDFLARE_ACCOUNT_ID=9ddfeeb93433d19b0bae8b257fb3fc98

    cd /downloads/repo
    git status                     # must be clean; commit first
    ./deploy-branch.sh preview-test   # prove here
    ./deploy-branch.sh main           # production
    node checks.mjs                   # behaviour check

## Why wrangler, and why functions/

Cloudflare Pages is a direct-upload project: every deploy REPLACES the whole tree, and Pages
Functions are bundled at deploy time from `functions/`. A deploy without them deletes the site's
API (`/api/login`, `/api/country`, `/api/files`) and breaks routes served through the middleware -
`/login` returns 500. That is exactly what happened on 13 Dec with a hand-rolled API upload: md5
manifest and no functions bundle. `deploy-branch.sh` runs `wrangler@4 pages deploy` from inside the
built tree, which bundles `functions/` automatically.

`functions/` is the 10 Dec source restored from the Drive backup. Its middleware fingerprint matches
what the live site does: `preview-` hosts pass through, everything else on `*.stepsy.pages.dev` and
`www.stepsyenglish.com` gets a 301 to `https://stepsyenglish.com`.

## If a publish fails

- Page 500 or a failed smoke test: deploy the previous good commit to `main` again (or roll back the
  deployment in the API), then say what broke.
- A page serving old bytes: assets carry `?v=<md5>`; bump it in the HTML that references them.
- Never retry blind. Read which check failed and why.

## Adding a fixed item to the check

Add one line to `checks.json`:

    {"kind":"marker","item":"short name","path":"/file.js","marker":"string that must be in the live file"}
    {"kind":"hash","item":"short name","path":"/file.js"}
    {"kind":"manual","item":"short name","steps":"how a person proves it on screen"}

## What this replaced, and why

The old path built from `/downloads/portal-canonical` with a compressed two-file driver. That copy
drifted from the real tree, and the 16:10 deploy on 13 Dec shipped 32 older front-end files over
today's fixes. Every rule above exists to make that impossible: the bytes come from the commit, and
the live site is compared back against it after every deploy.
