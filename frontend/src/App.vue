<template>
  <div class="container">
    <h1>Orders (Extended Reference Pattern)</h1>
    <ul class="orders-list">
      <li v-for="o in orders" :key="o._id" class="order-item">
        <div class="order-header">
          <strong>Order #{{ o.orderId }}</strong>
        </div>
        <div class="order-details">
          <span class="product-name">{{ o.product.name }}</span>
          <span class="product-price">@ ${{ o.product.price.toFixed(2) }}</span>
          <span class="quantity">× {{ o.quantity }}</span>
        </div>
      </li>
    </ul>
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const orders = ref([])
const error = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('/api/orders')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    orders.value = await res.json()
  } catch (err) {
    error.value = 'Failed to load orders: ' + err.message
  }
})
</script>

<style>
.container {
  max-width: 600px;
  margin: 2rem auto;
  font-family: sans-serif;
}
h1 {
  margin-bottom: 1rem;
  font-size: 1.5rem;
}
.orders-list {
  list-style: none;
  padding: 0;
}
.order-item {
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 0.75rem;
  background: #fafafa;
}
.order-header {
  margin-bottom: 0.5rem;
}
.order-details {
  display: flex;
  gap: 0.5rem;
  font-size: 0.95rem;
}
.product-name {
  font-weight: 500;
}
.product-price {
  color: #333;
}
.quantity {
  color: #555;
}
.error {
  color: red;
  margin-top: 1rem;
}
</style>
