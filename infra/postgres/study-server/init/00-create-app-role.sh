#!/usr/bin/env bash
set -euo pipefail

app_password="$(cat /run/secrets/study_db_password)"
psql \
    --username "$POSTGRES_USER" \
    --dbname "$POSTGRES_DB" \
    --set ON_ERROR_STOP=1 \
    --set "app_password=$app_password" <<'SQL'
SELECT format('CREATE ROLE %I LOGIN PASSWORD %L', 'study2work_user', :'app_password')
WHERE NOT EXISTS (
    SELECT 1 FROM pg_roles WHERE rolname = 'study2work_user'
)
\gexec
SQL
unset app_password
