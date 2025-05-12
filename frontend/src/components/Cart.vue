<template>
  <div class="cart">
    <h1>My Cart (User: {{ userId }})</h1>
    <div v-if="error" class="error">{{ error }}</div>
    <ul v-else-if="items.length" class="list">
      <li v-for="item in items" :key="item._id" class="card">
        <div class="header">
          <strong>{{ item.productSnapshot.name }}</strong>
          <span>× {{ item.quantity }}</span>
        </div>
        <div class="body">
          <span class="price">\${{ item.productSnapshot.price.toFixed(2) }}</span>
          <small class="date">Added: {{ formatDate(item.addedAt) }}</small>
        </div>
      </li>
    </ul>
    <p v-else class="empty">Your cart is empty.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const userId = 'u1', items = ref([]), error = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`/api/cart/${userId}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    items.value = await res.json()
  } catch (err) {
    error.value = 'Failed to load cart: ' + err.message
  }
})

function formatDate(dt) {
  return new Date(dt).toLocaleString()
}
</script>

<style scoped>
.cart { max-width: 600px; margin: 2rem auto; font-family: sans-serif; }
.list { list-style: none; padding: 0; display: grid; gap: 1rem; }
.card { padding: 1rem; border: 1px solid #ddd; border-radius: 6px; background: #fff; }
.header { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
.body { display: flex; justify-content: space-between; align-items: center; }
.price { font-weight: bold; }
.date { color: #666; font-size: 0.85rem; }
.empty, .error { text-align: center; color: #555; margin-top: 1rem; }
.error { color: red; }
</style>
