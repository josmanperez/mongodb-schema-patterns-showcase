#!/usr/bin/env bash
set -e

if [ $# -ne 3 ]; then
  echo "Usage: $0 <orderId> <productId> <quantity>"
  echo "Example: $0 1003 681cbf259d526a81911e0fc2 3"
  exit 1
fi

ORDER_ID=$1
PRODUCT_ID=$2
QUANTITY=$3

echo "🛒 Creating order $ORDER_ID for product $PRODUCT_ID (qty: $QUANTITY)..."
curl -s -X POST http://localhost:3001/api/orders \
  -H "Content-Type: application/json" \
  -d "{\"orderId\":${ORDER_ID},\"productId\":\"${PRODUCT_ID}\",\"quantity\":${QUANTITY}}"
echo -e "\n✅ Order created."
