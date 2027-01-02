#!/usr/bin/env bash
# deploy-branch.sh - deploy the repo tree (with Pages Functions) to a Pages branch.
#   ./deploy-branch.sh preview-test      # prove on the preview branch first
#   ./deploy-branch.sh main              # production
# Tree comes from /downloads/repo only. Repo-only files are never uploaded.
set -euo pipefail
BRANCH="${1:?usage: deploy-branch.sh <branch>}"
REPO=/downloads/repo
# One canonical tree: the live site is deployed from the `live` branch only, and previews from a
# `preview-*` branch. Any other branch (master included) is not a deploy source: its tree can be
# missing pages that are live, and deploying it would silently delete them.
GBRANCH="$(git -C "$REPO" rev-parse --abbrev-ref HEAD)"
case "$GBRANCH" in
  live|preview-*) : ;;
  *) echo "REFUSED: deploy source must be the 'live' branch or a 'preview-*' branch (checked out: $GBRANCH)." >&2
     echo "         git -C $REPO checkout live    # then deploy" >&2
     exit 2 ;;
esac
# The ?v= hashes are part of the tree, not of the author's memory. Recompute them here, then refuse
# to deploy a tree whose hashes had to be rewritten: the deploy would otherwise ship HTML that
# points at an old hash, or a committed page that disagrees with what went live.
node "$REPO/tools/build-css.mjs" >/dev/null || { echo "BUILD-CSS FAILED - not deploying" >&2; exit 1; }
node "$REPO/tools/build-portal-css.mjs" >/dev/null || { echo "BUILD-PORTAL-CSS FAILED - not deploying" >&2; exit 1; }
node "$REPO/tools/version-assets.mjs" >/dev/null || { echo "VERSION-ASSETS FAILED - not deploying" >&2; exit 1; }
node "$REPO/tools/build-sitemap.mjs" >/dev/null || { echo "BUILD-SITEMAP FAILED - not deploying" >&2; exit 1; }
if ! git -C "$REPO" diff --quiet; then
  echo "REFUSED: asset hashes were stale. tools/build-css.mjs or tools/version-assets.mjs just rewrote:" >&2
  git -C "$REPO" diff --stat | tail -5 >&2
  echo "         commit that, then deploy again." >&2
  exit 3
fi
OUT=/downloads/deploy-tree
rm -rf "$OUT"; mkdir -p "$OUT"
cd "$REPO"
# every tracked file except repo tooling
tar cf - --exclude=.git . | ( cd "$OUT" && tar xf - )
# Internal engineering docs stay out of the public tree: Cloudflare Pages serves every uploaded
# file, so DEPLOY.md, notes/ and the certificate design source were readable at /DEPLOY.md and
# /notes/*.md. cert/background.jpg stays because cert-pdf.js fetches it at runtime.
rm -rf "$OUT/.git" "$OUT/publish.mjs" "$OUT/preview-test.mjs" "$OUT/deploy-branch.sh" "$OUT/postcheck.sh" "$OUT/NEXT.md" \
       "$OUT/checks.mjs" "$OUT/checks.json" "$OUT/PUBLISHING-RULES.md" "$OUT/README.md" \
       "$OUT"/NOTES-* "$OUT/check-content.sh" "$OUT/tools" "$OUT/repo-snapshot"* "$OUT/workers" "$OUT/db" \
       "$OUT"/grades-fixtures.* "$OUT/.restore-note.txt" \
       "$OUT/DEPLOY.md" "$OUT"/notes "$OUT/cert/spec.json" "$OUT/cert/background.pdf"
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
  # the Drive upload needs the tools CLI, which does not exist where this script runs: the
  # upload silently failed here on 14 Dec and the deploy still reported success. Name the file
  # instead, and upload it from a shell that has the CLI.
  echo "SNAPSHOT TO UPLOAD: $SNAP"
fi
