<template>
  <div>
    <h1>Products (Schema Versioning)</h1>
    <ul class="list">
      <li v-for="p in products" :key="p._id" class="item">
        <div class="info">
          <strong>{{ p.name }}</strong> — ${{ p.price.toFixed(2) }}
          <span v-if="p.inStock">✅ In Stock</span>
        </div>
        <!-- Add to Cart button -->
        <button @click="addToCart(p._id)" class="add-btn">
          Add to Cart
        </button>
      </li>
    </ul>
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter }      from 'vue-router'

const products = ref([]), error = ref(null)
const router   = useRouter()
const userId   = 'u1'  // hardcoded demo user

onMounted(async () => {
  try {
    const res = await fetch('/api/products')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    products.value = await res.json()
  } catch (err) {
    error.value = 'Failed to load products: ' + err.message
  }
})

async function addToCart(productId) {
  try {
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, productId, quantity: 1 })
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    // Tras añadir, navegamos al carrito
    router.push('/cart')
  } catch (err) {
    error.value = 'Failed to add to cart: ' + err.message
  }
}
</script>

<style scoped>
.list { list-style: none; padding: 0; }
.item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1rem; border: 1px solid #ddd; border-radius: 4px; margin-bottom: 1rem;
  background: #fafafa;
}
.add-btn {
  padding: 0.5rem 1rem; border: none; border-radius: 4px;
  background: #2a9d8f; color: white; cursor: pointer;
}
.add-btn:hover { background: #21867a; }
.error { color: red; margin-top: 1rem; }
</style>
