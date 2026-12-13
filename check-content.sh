#!/usr/bin/env bash
# check-content.sh - content guard.
# postcheck.sh proves the bytes we uploaded are the bytes the CDN serves. It cannot prove the
# copy is right: a restore from an older tree ships old copy and passes every byte check.
# This looks at what the text says, before a production deploy (against the built tree) and
# after it (against the live site). Any hit fails the deploy and names the file or URL.
#   ./check-content.sh dir  /downloads/deploy-tree
#   ./check-content.sh live https://stepsyenglish.com
set -uo pipefail

MODE="${1:?usage: check-content.sh <dir|live> <path-or-base>}"
TARGET="${2:?usage: check-content.sh <dir|live> <path-or-base>}"
fail=0

# Copy that must never come back. Every entry is a fix we have made more than once.
BAD_COPY=(
  "9 مستويات"
  "تسع مستويات"
  "9 levels"
  "9 شهور"
  "9-month"
  "9 months"
  "3 مراحل، خطوة بخطوة"
  "9 levels done"
  "ومدة المحاضرة 60 دقيقة"
  "60 minutes each"
  "الـ9 Levels"
  "9-level English course"
  "متابعة يومية على واتساب"
  "متابعة يومية واتساب"
  "متابعة وتصحيح يومية على WhatsApp"
  "متابعة يومية على WhatsApp"
  "daily WhatsApp follow-up"
  "follow-up on WhatsApp"
  "follow-up and correction on WhatsApp"
  "STEPSY | 9-level"
)

# Copy that must be there. A tree that lost it is a tree restored from an older copy.
GOOD_COPY=(
  "12 مستوى"
  "90 دقيقة (ساعة ونص) في الجروب"
  "3 ما قبل المتقدم"
  "3 محادثة متقدمة"
  "متابعة يومية على الموقع"
  "follow-up on the site"
)

# Rendered-value failures: a template printed a missing value.
BAD_RENDER=(">undefined<" ">null<" ">NaN<" "undefined دقيقة" "null دقيقة")

# Raw keys that must never reach a rendered page (they belong in code, not in copy).
BAD_KEYS=("acc_basic_t" "faq_a1" "v_prog" "ielts_link")

report() { printf '  %-12s %s\n' "$1" "$2"; fail=1; }

if [ "$MODE" = "dir" ]; then
  echo "content guard: built tree $TARGET"
  for s in "${BAD_COPY[@]}"; do
    hits=$(grep -rlF -- "$s" "$TARGET" --include='*.html' --include='*.js' --exclude=check-content.sh 2>/dev/null || true)
    [ -n "$hits" ] && report "BAD COPY" "\"$s\" in $(echo "$hits" | sed "s|$TARGET/||" | tr '\n' ' ')"
  done
  for s in "${GOOD_COPY[@]}"; do
    grep -rqF -- "$s" "$TARGET" --include='*.html' --include='*.js' 2>/dev/null || report "MISSING" "\"$s\" not found in the tree"
  done
  for s in "${BAD_RENDER[@]}"; do
    hits=$(grep -rlF -- "$s" "$TARGET" --include='*.html' --exclude=check-content.sh --exclude='NOTES-*' 2>/dev/null || true)
    [ -n "$hits" ] && report "BAD RENDER" "\"$s\" in $(echo "$hits" | sed "s|$TARGET/||" | tr '\n' ' ')"
  done
  for s in "${BAD_KEYS[@]}"; do
    hits=$(grep -rlF -- ">$s<" "$TARGET" --include='*.html' 2>/dev/null || true)
    [ -n "$hits" ] && report "RAW KEY" "$s in $(echo "$hits" | sed "s|$TARGET/||" | tr '\n' ' ')"
  done
else
  echo "content guard: live $TARGET"
  PAGES=("/" "/ielts" "/learn-english-online" "/placement" "/policy" "/about" "/join" "/login")
  for p in "${PAGES[@]}"; do
    body=$(curl -s --max-time 20 "$TARGET$p?cg=$(date +%s)" || true)
    if [ -z "$body" ]; then report "EMPTY" "$p returned nothing"; continue; fi
    for s in "${BAD_COPY[@]}" "${BAD_RENDER[@]}"; do
      printf '%s' "$body" | grep -qF -- "$s" && report "LIVE" "\"$s\" on $p"
    done
  done
fi

if [ "$fail" -eq 0 ]; then echo "content guard: clean"; else echo "CONTENT GUARD FAILED"; fi
exit "$fail"
