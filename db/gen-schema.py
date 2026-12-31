#!/usr/bin/env python3
"""Regenerate db/schema.sql from the live project.

Schema, policies and grants only - no rows, no student data, no emails, no phone numbers.
Needs psql and the database password in PGPASSWORD:

    export PGPASSWORD=$(cat /home/sandbox/.vault/supabase-db-password-stepsy-b7037e/password)
    python3 db/gen-schema.py > /tmp/schema_new.sql && mv /tmp/schema_new.sql db/schema.sql

Whitespace inside policy predicates is squashed to single spaces, so a diff after a
regeneration shows real changes only.
"""

import os
import subprocess

DB = ("host=aws-0-eu-west-1.pooler.supabase.com port=5432 "
      "user=postgres.gragwxrldlovyncaawye dbname=postgres sslmode=require")


def q(sql):
    r = subprocess.run(["psql", DB, "-At", "-F", "\t", "-c", sql],
                       capture_output=True, text=True, env=dict(os.environ))
    if r.returncode:
        raise SystemExit(r.stderr)
    return [line.split("\t") for line in r.stdout.strip().split("\n") if line]


tables = q("""
select c.relname, c.relrowsecurity::text,
       (select count(*) from pg_policy p where p.polrelid = c.oid)::text
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' order by c.relname;
""")

policies = q("""
select tablename, policyname, cmd, array_to_string(roles, ','),
       regexp_replace(coalesce(qual, '-'), '\\s+', ' ', 'g')
from pg_policies where schemaname = 'public' order by tablename, policyname;
""")

views = q("""
select c.relname, coalesce(array_to_string(c.reloptions, ','), '')
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'v' order by c.relname;
""")

funcs = q("""
select p.proname || '(' || pg_get_function_identity_arguments(p.oid) || ')',
       case when p.prosecdef then 'definer' else 'invoker' end,
       has_function_privilege('anon', p.oid, 'EXECUTE')::text,
       has_function_privilege('authenticated', p.oid, 'EXECUTE')::text
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public' order by 1;
""")

out = []
out.append("-- STEPSY database schema snapshot - project stepsy-portal (gragwxrldlovyncaawye)")
out.append("-- Captured 2026-12-31 from the live project: schema, policies and grants only.")
out.append("-- No rows, no student data, no emails, no phone numbers.")
out.append("-- Regenerate with db/gen-schema.py after any schema change.")
for title, rows, fmt in (
    ("TABLES", tables, lambda r: f"{r[0]} | rls={r[1]} | policies={r[2]}"),
    ("POLICIES", policies, lambda r: f"{r[0]} | {r[1]} | {r[2]} | {r[3]} | {r[4]}"),
    ("VIEWS", views, lambda r: f"{r[0]} | opts={r[1] or '-'}"),
    ("FUNCTIONS", funcs, lambda r: f"{r[0]} | {r[1]} | anon={r[2]} auth={r[3]}"),
):
    out.append("")
    out.append("-- ============================================================")
    out.append(f"-- {title}")
    out.append("-- ============================================================")
    out.extend(fmt(r) for r in rows)
print("\n".join(out))
