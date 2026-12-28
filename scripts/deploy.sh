#!/usr/bin/env bash
# Pull, build and restart the site. Run on the server:
#
#   bash scripts/deploy.sh
#
# Stops at the first failing step, so a failed build never restarts pm2.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

git pull origin main
npm run build
pm2 restart 23

echo "Deployed $(git rev-parse --short HEAD)"
