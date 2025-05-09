#!/usr/bin/env bash
set -e

echo "⚙️  Running schema migration to v2..."
docker-compose exec backend npm run migrate
echo "✅ Migration complete."
