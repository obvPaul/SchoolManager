#!/usr/bin/env bash
# Bringt die App auf der VM auf den Stand von main: Code holen, Migrationen und
# Testdaten einspielen, bauen und mit pm2 neu starten. Aufruf im Repo auf der VM: npm run deploy
set -euo pipefail

cd "$(dirname "$0")/.."

echo "Code von main holen"
git checkout main
git pull --ff-only

echo "Pakete installieren"
npm install

echo "Migrationen einspielen"
npx supabase migration up

echo "Testdaten einspielen"
bash scripts/seed-vm.sh

echo "Bauen"
npm run build

echo "Neu starten"
npx pm2 startOrReload ecosystem.config.cjs --update-env
npx pm2 save

echo "Fertig: http://$(hostname -I | awk '{print $1}'):3000"
