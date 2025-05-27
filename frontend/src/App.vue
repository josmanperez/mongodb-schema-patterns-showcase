<template>
  <div>
    <h1>Product List (Computed Pattern)</h1>
    <ul>
      <li v-for="p in products" :key="p._id" style="margin-bottom: 1.5em;">
        <div>
          <strong>{{ p.name }}</strong>
          — ${{ p.price }}
          <span v-if="p.averageRating !== undefined">
            — ⭐ {{ p.averageRating.toFixed(2) }}
          </span>
        </div>

        <!-- Atributos dinámicos -->
        <ul>
          <li v-for="attr in p.attributes" :key="attr.key">
            {{ attr.key }}: {{ attr.value }}
          </li>
        </ul>

        <!-- Reviews -->
        <div v-if="p.reviews && p.reviews.length">
          <em>Reviews:</em>
          <ul>
            <li v-for="(r, idx) in p.reviews" :key="idx">
              {{ r.userId }}: {{ r.rating }} / 5
            </li>
          </ul>
        </div>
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

<style>
/* Opcional: un poco de espacio entre secciones */
ul { list-style-type: none; padding-left: 0; }
li > div { font-size: 1.1em; }
</style>
