#!/usr/bin/env bash
# Data backup of the live project, for the free plan that ships no backups.
#   ./tools/backup-db.sh [output-dir]     (default: /downloads/backups)
# Writes one CSV per public table plus a row-count manifest, then a .tar.gz of the set.
# The dump holds real student data: keep it out of this repository.
#
# pg_dump is not used on purpose: the workspace client is v14 and the server is v17, and
# pg_dump refuses a version mismatch. psql talks to the pooler fine, so the data goes out
# as CSV. Schema lives in db/schema.sql and db/*.sql.
set -euo pipefail
OUT=${1:-/downloads/backups}
PWFILE=/home/sandbox/.vault/supabase-db-password-stepsy-b7037e/password
CONN="host=aws-0-eu-west-1.pooler.supabase.com port=5432 user=postgres.gragwxrldlovyncaawye dbname=postgres sslmode=require"
[ -r "$PWFILE" ] || { echo "no db password at $PWFILE" >&2; exit 1; }
export PGPASSWORD=$(cat "$PWFILE")
TS=$(date +%Y%m%d-%H%M)
D="$OUT/data-$TS"
mkdir -p "$D"
psql "$CONN" -tAc "select tablename from pg_tables where schemaname='public' order by tablename" > "$D/_tables.txt"
n=0
while read -r t; do
  [ -z "$t" ] && continue
  psql "$CONN" -q -c "\copy public.\"$t\" to '$D/$t.csv' with (format csv, header true)"
  n=$((n+1))
done < "$D/_tables.txt"
psql "$CONN" -tAc "select tablename||','||n_live_tup from pg_stat_user_tables where schemaname='public' order by tablename" > "$D/_rowcounts.csv"
tar -czf "$OUT/stepsy-data-$TS.tar.gz" -C "$OUT" "data-$TS"
rm -rf "$D"
echo "backed up $n tables -> $OUT/stepsy-data-$TS.tar.gz"
