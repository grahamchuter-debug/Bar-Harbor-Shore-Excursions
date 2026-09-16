#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ ! -f node_modules/.bin/wrangler ]]; then npm install; fi
echo "Building Bar Harbor Shore Excursions..."
npm run build
echo "Deploying to Cloudflare Pages..."
npx wrangler pages deploy out --project-name=bar-harbor-shore-excursions
echo ""
echo "Done. Production origin is Cloudflare Pages (not Workers)."
echo "  Project: bar-harbor-shore-excursions"
echo "  Domains: barharborshoreexcursions.com / www"
