#!/usr/bin/env bash
set -e

echo "🔄 Seeding MongoDB via Docker..."
docker-compose exec backend npm run seed
echo "✅ Done."
