#!/usr/bin/env bash
set -e

echo "🔄 Seeding cart_catalog via Docker..."
docker-compose exec backend npm run seed:cart
echo "✅ Done."
