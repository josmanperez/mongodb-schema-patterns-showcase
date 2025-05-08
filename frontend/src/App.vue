<template>
  <div>
    <h1>Product List</h1>
    <ul>
      <li v-for="p in products" :key="p._id">
        {{ p.name }} — ${{ p.price }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const products = ref([])

onMounted(async () => {
  const res = await fetch('/api/products')
  products.value = await res.json()
})
</script>
