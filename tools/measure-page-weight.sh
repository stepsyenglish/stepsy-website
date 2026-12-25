#!/usr/bin/env bash
# measure-page-weight.sh - what a page actually costs a phone, as served.
#
#   tools/measure-page-weight.sh                     # the default set, against production
#   tools/measure-page-weight.sh https://preview-x.stepsy.pages.dev  /
#
# Prints, per page: number of files the HTML points at, total compressed bytes (curl --compressed,
# so this is the transfer size, not the raw file size), and the five heaviest files. It reads the
# HTML only, so JS that pulls more JS at runtime is not counted - it is a floor, not the ceiling.
set -uo pipefail
BASE="${1:-https://stepsyenglish.com}"
shift || true
PAGES=("$@")
if [ ${#PAGES[@]} -eq 0 ]; then PAGES=("" student join ielts); fi

for page in "${PAGES[@]}"; do
  html=$(curl -sS --compressed "$BASE/$page?cb=$RANDOM")
  echo "=== /${page:-home}"
  urls=$(echo "$html" | grep -oE '(src|href)="[^"]+\.(js|css|woff2|png|jpg|webp|svg)[^"]*"' \
    | sed -E 's/^(src|href)="//; s/"$//' | sort -u)
  total=0; n=0; sizes=$(mktemp)
  for u in $urls; do
    case "$u" in
      http*) full="$u" ;;
      /*)    full="$BASE$u" ;;
      *)     full="$BASE/$u" ;;
    esac
    sz=$(curl -sS --compressed -o /dev/null -w "%{size_download}" "$full")
    total=$((total + sz)); n=$((n + 1))
    printf '%8d  %s\n' "$sz" "$u" >> "$sizes"
  done
  echo "  files=$n  transfer=$((total / 1024))KB  html=$(( $(echo -n "$html" | wc -c) / 1024 ))KB"
  sort -rn "$sizes" | head -5 | awk '{printf "   %6.1fKB %s\n", $1/1024, $2}'
  rm -f "$sizes"
done
