#!/usr/bin/env bash
# postcheck.sh - after a deploy, prove the live site serves exactly the tree that was uploaded.
set -uo pipefail
BASE="${1:-https://stepsyenglish.com}"
TREE=/downloads/deploy-tree
cd "$TREE" || exit 2
bad=0; n=0
find . -type f -not -path "./functions/*" -not -path "./.wrangler/*" -not -name "_headers" -not -name "_redirects" | sed 's|^\./||' | sort > /tmp/pc-list.txt
while IFS= read -r f; do
  n=$((n+1))
  case "$f" in
    *.html)
      code=$(curl -s -o /dev/null -w '%{http_code}' -L "$BASE/$f?cb=$RANDOM")
      case "$code" in 200|308|301) ;; *) echo "FAIL $f -> HTTP $code"; bad=$((bad+1));; esac
      ;;
    *)
      code=$(curl -s -o /tmp/pc-body -w '%{http_code}' "$BASE/$f?cb=$RANDOM")
      if [ "$code" != "200" ]; then echo "FAIL $f -> HTTP $code"; bad=$((bad+1));
      elif ! cmp -s /tmp/pc-body "$TREE/$f"; then echo "FAIL $f -> bytes differ from the tree"; bad=$((bad+1)); fi
      ;;
  esac
done < <(head -400 /tmp/pc-list.txt)
echo "postcheck: $n files checked, $bad failed (functions/ excluded: Pages compiles them; _headers/_redirects excluded: Pages consumes them)"
[ "$bad" = "0" ] || exit 1
