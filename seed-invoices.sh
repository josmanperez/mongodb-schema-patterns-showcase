#!/usr/bin/env bash
set -e
echo "🔄 Seeding invoices_catalog via Docker..."
docker-compose exec backend npm run seed:invoices
echo "✅ Done."
