#!/usr/bin/env bash
# Applies the migrations to a scratch database on a local Postgres and runs the RLS checks.
# Needs psql and a Postgres you can create databases on (PGHOST/PGUSER etc. are respected).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
db="hushh_rls_$$"
createdb "$db"
trap 'dropdb --if-exists "$db"' EXIT
psql -q -v ON_ERROR_STOP=1 -d "$db" -f "$here/stub-auth.sql"
for f in "$here"/../migrations/*.sql; do psql -q -v ON_ERROR_STOP=1 -d "$db" -f "$f"; done
psql -q -v ON_ERROR_STOP=1 -d "$db" -f "$here/rls.test.sql" | grep "RLS checks passed"
