<template>
  <div class="container">
    <h1>Products (Schema Versioning)</h1>
    <ul class="products-list">
      <li v-for="p in products" :key="p._id" class="product-item">
        <div class="product-info">
          <strong>{{ p.name }}</strong> — ${{ p.price.toFixed(2) }}
        </div>
        <div class="stock-status">
          <!-- Show only if inStock exists and is true -->
          <span v-if="p.inStock">✅ In Stock</span>
        </div>
      </li>
    </ul>
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const products = ref([])
const error = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('/api/products')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    products.value = await res.json()
  } catch (err) {
    error.value = 'Failed to load products: ' + err.message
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
.products-list {
  list-style: none;
  padding: 0;
}
.product-item {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 1rem;
  background: #fafafa;
}
.product-info {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}
.stock-status {
  font-size: 0.95rem;
  color: #333;
}
.error {
  color: red;
  margin-top: 1rem;
}
</style>