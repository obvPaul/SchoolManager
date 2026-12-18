#!/usr/bin/env bash
# Spielt alle Seeds aus supabase/seeds/ in die laufende Datenbank ein, ohne etwas zu löschen.
# Jeder Seed muss mehrfach laufen dürfen. Aufruf im Repo auf der VM: npm run seed
set -euo pipefail

cd "$(dirname "$0")/.."

cat supabase/seeds/*.sql | docker exec -i supabase_db_schoolmanager \
  psql -U postgres -d postgres -v ON_ERROR_STOP=1 --quiet
