# The chat workers are not in this repo

`stepsy-agent` and `stepsy-agent-v2` (the second one serves `widget.js` and `/api/chat` for the
chat bubble) are Cloudflare Workers that were created and edited through the Cloudflare API, not
from this tree. There is no source copy here, so any change to the bot has to be made against the
deployed script — which is a risk:

- nobody can review a change before it ships, and there is no diff in git;
- a mistake can only be undone from a copy someone kept by hand;
- two workers carry the same code, so a fix has to be applied twice.

The 16 Dec level-count fix ("The Basic course is 9 levels" in two canned answers) was done this
way: the script was fetched from the API, patched, syntax-checked, and uploaded back with the same
metadata (`main_module: worker.js`, the `AI` binding, `compatibility_date 2025-11-01`). A copy of
the original script is kept outside the repo.

What we want: the worker source in this repo (a `workers/stepsy-agent/` folder with `worker.js`
and a `wrangler.toml`), so a change is a commit, a review, and a deploy — not an API edit.
