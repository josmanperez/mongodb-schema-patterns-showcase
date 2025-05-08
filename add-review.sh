#!/usr/bin/env bash
set -e

if [ $# -ne 3 ]; then
  echo "Usage: $0 <productId> <userId> <rating>"
  echo "Example: $0 681cbf259d526a81911e0fc1 u6 4"
  exit 1
fi

PRODUCT_ID=$1
USER_ID=$2
RATING=$3

echo "📝 Adding review for product $PRODUCT_ID (user: $USER_ID, rating: $RATING)..."
curl -s -X POST "http://localhost:3001/api/products/${PRODUCT_ID}/reviews" \
  -H "Content-Type: application/json" \
  -d "{\"userId\":\"${USER_ID}\",\"rating\":${RATING}}"
echo -e "\n✅ Review added."
