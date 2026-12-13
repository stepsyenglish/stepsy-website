#!/usr/bin/env bash
# deploy-branch.sh - deploy the repo tree (with Pages Functions) to a Pages branch.
#   ./deploy-branch.sh preview-test      # prove on the preview branch first
#   ./deploy-branch.sh main              # production
# Tree comes from /downloads/repo only. Repo-only files are never uploaded.
set -euo pipefail
BRANCH="${1:?usage: deploy-branch.sh <branch>}"
REPO=/downloads/repo
OUT=/downloads/deploy-tree
rm -rf "$OUT"; mkdir -p "$OUT"
cd "$REPO"
# every tracked file except repo tooling
tar cf - --exclude=.git . | ( cd "$OUT" && tar xf - )
rm -rf "$OUT/.git" "$OUT/publish.mjs" "$OUT/preview-test.mjs" "$OUT/deploy-branch.sh" "$OUT/postcheck.sh" "$OUT/NEXT.md" \
       "$OUT/checks.mjs" "$OUT/checks.json" "$OUT/PUBLISHING-RULES.md" "$OUT/README.md" \
       "$OUT"/NOTES-* "$OUT/check-content.sh" "$OUT/tools" "$OUT/repo-snapshot"*
rm -rf "$OUT/.wrangler"
# stamp the build id on every page that carries one, so build-guard sees a new id after each deploy
STAMP="$(date -u +%Y%m%dT%H%M%S)-$(git -C "$REPO" rev-parse --short HEAD)"
grep -rl 'name="stepsy-build"' "$OUT" --include='*.html' | while read -r f; do
  sed -i "s/name=\"stepsy-build\" content=\"[^\"]*\"/name=\"stepsy-build\" content=\"$STAMP\"/" "$f"
done
echo "build stamp: $STAMP"
echo "tree: $(find "$OUT" -type f | wc -l) files, functions: $(find "$OUT/functions" -type f 2>/dev/null | wc -l)"
cd "$OUT"
# content guard: old copy never ships, even when the tree came from an older snapshot
"$REPO/check-content.sh" dir "$OUT" || { echo "CONTENT GUARD FAILED - not deploying"; exit 1; }
npx --yes wrangler@4 pages deploy . --project-name stepsy --branch "$BRANCH" --commit-dirty=true 2>&1 | tail -6
BASE=$([ "$BRANCH" = "main" ] && echo https://stepsyenglish.com || echo "https://$BRANCH.stepsy.pages.dev")
"$REPO/postcheck.sh" "$BASE" || { echo "POSTCHECK FAILED - $BASE does not match the tree"; exit 1; }
"$REPO/check-content.sh" live "$BASE" || { echo "CONTENT GUARD FAILED on the live site - $BASE serves wrong copy"; exit 1; }
# snapshot the master to STEPSY/Website after a successful production deploy
if [ "$BRANCH" = "main" ]; then
  SHA=$(git -C /downloads/repo rev-parse --short HEAD)
  SNAP="/downloads/repo-snapshot-$SHA-$(date +%Y%m%dT%H%M).tar.gz"
  tar czf "$SNAP" -C /downloads --exclude=repo/.git repo
  tools google-drive upload --file-path "$SNAP" --name "$(basename "$SNAP")" \
    --parent-id 128Uu1aZx7PnrI3DmdeSH23chYG79UU5r --json >/dev/null && echo "snapshot: $(basename "$SNAP")"
fi
