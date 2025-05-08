<template>
  <div>
    <h1>Product List (Attribute Pattern)</h1>
    <ul>
      <li v-for="p in products" :key="p._id">
        <strong>{{ p.name }}</strong> — ${{ p.price }}
        <ul>
          <li v-for="attr in p.attributes" :key="attr.key">
            {{ attr.key }}: {{ attr.value }}
          </li>
        </ul>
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
