# stepsy-agent-v2 (chat worker)

Serves `widget.js` and `/api/chat` for the chat bubble at https://stepsy-agent-v2.stepsyenglish.workers.dev.

This copy is the source of record. It is deployed with the Cloudflare API (PUT
`/accounts/<account>/workers/scripts/stepsy-agent-v2`), not with `wrangler`:

```
python3 - <<'PY'
raw = open('workers/stepsy-agent-v2/worker.js', encoding='utf-8').read()
open('/tmp/worker.js','w',encoding='utf-8').write(raw)
PY
curl -X PUT -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  -F 'metadata={"main_module":"worker.js","compatibility_date":"2025-11-01","usage_model":"standard","bindings":[{"type":"ai","name":"AI"}]};type=application/json' \
  -F 'worker.js=@/tmp/worker.js;filename=worker.js;type=application/javascript+module' \
  https://api.cloudflare.com/client/v4/accounts/<account>/workers/scripts/stepsy-agent-v2
```

`workers/` is never uploaded to the site: `deploy-branch.sh` drops it from the upload tree.

Contains the approved question bank (19 Dec, 115 entries) as `BANK`, matched locally before any
model call. Keep `bank_id` in the response when testing.
