# The chat worker: source is in the repo, deploy is still a hand-built PUT

`stepsy-agent-v2` serves `widget.js` and `/api/chat` for the chat bubble on every page. Its source
now lives in this tree at `workers/stepsy-agent-v2/worker.js`.

On 2026-12-27 the deployed script was fetched from the Cloudflare API and compared with that file:
they were **identical, byte for byte** (233,084 bytes, `etag 8a66492a…bd7e4bde`). So the repo copy is
the real source, and a change can be a commit with a diff — the thing this note used to say was
missing. Keep it that way: never patch the deployed script in place, and re-check the diff after any
deploy made from outside this tree.

## What is still missing

A `wrangler.toml` for the worker. Until then the deploy is a multipart `PUT` built by hand (below),
which is easy to get wrong: the metadata has to carry the `AI` binding and the compatibility date or
the upload either fails or ships a worker that cannot call Workers AI.

`stepsy-agent` (the older worker) is still outside this repo. Its code is a variant of the same
script, so a fix applied to one does not reach the other automatically.

## The procedure that was actually used (27 Dec, IELTS price guard)

Run in the workspace box; the token lives in the vault.

```bash
T=$(cat /home/sandbox/.vault/cloudflare-token-v2-808de1/password)
A=9ddfeeb93433d19b0bae8b257fb3fc98

# 1. Back up what is deployed, before touching anything. The GET answers with a multipart body;
#    keep the raw file (that is the backup) and extract the module for diffing.
curl -s -H "Authorization: Bearer $T" \
  "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts/stepsy-agent-v2" \
  -o stepsy-agent-v2-$(date -u +%Y%m%dT%H%M%S).published.js

# 2. Confirm the deployed script equals the repo copy before editing. If it does not, stop and
#    find out why - editing the repo copy would silently revert whatever is deployed.
#    (extract the worker.js part of the multipart body, then `diff` it against
#     workers/stepsy-agent-v2/worker.js)

# 3. Read the bindings that the upload must reproduce.
curl -s -H "Authorization: Bearer $T" \
  "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts/stepsy-agent-v2/settings"
#    -> bindings: [{"type":"ai","name":"AI"}], compatibility_date 2025-11-01

# 4. Edit workers/stepsy-agent-v2/worker.js, then syntax-check it before it goes anywhere.
node --check workers/stepsy-agent-v2/worker.js

# 5. Upload. metadata carries main_module + the bindings; the second part is the module itself.
curl -s -X PUT "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts/stepsy-agent-v2" \
  -H "Authorization: Bearer $T" \
  -F 'metadata={"main_module":"worker.js","compatibility_date":"2025-11-01","bindings":[{"type":"ai","name":"AI"}]};type=application/json' \
  -F 'worker.js=@workers/stepsy-agent-v2/worker.js;type=application/javascript+module'

# 6. Fetch it again and diff. The upload can report success and still not be what you meant.
```

Then test the real widget on https://stepsyenglish.com - the worker answers on the live site within
seconds, there is no cache to wait out. Ask the question the change was about, and ask the question
next to it that must not change.

## Where the bot's facts live (so a copy change touches all of them)

Prices are in four places in `worker.js` and they must agree, or the answer-checker rejects a reply
that quotes a number it does not know:

1. `PRICES` - the table `priceReply()` builds canned answers from.
2. `priceReply()` - the wording of that answer.
3. The system-prompt facts block near the top of the file - the same table written as prose for the
   model.
4. `BANK` - keyword quick answers, one entry per price line.
5. `RE_ANSWERED` - the whitelist of numbers allowed in any reply. Update it with the others.

The site's own price panel is markup in `index.html` (`#pricing`), not data the worker reads.

## Rule that came out of 27 Dec

`RE_PRICE` was tested before `RE_SPECIALS`, so "how much is the IELTS course" was answered with the
level price list - a different course's price. Any keyword branch added later goes **above** the
price branch, or the same bug comes back.
