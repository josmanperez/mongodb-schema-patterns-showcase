<template>
  <div class="invoices">
    <!-- Mensaje de error -->
    <div v-if="error" class="error">{{ error }}</div>

    <!-- Detalles de la factura solo si invoice ya está cargada -->
    <div v-else-if="invoice">
      <h2>Invoice Details (ID: {{ invoice._id }})</h2>

      <div class="header">
        <p><strong>Customer:</strong> {{ invoice.customerId }}</p>
        <p><strong>Date:</strong> {{ formatDate(invoice.date) }}</p>
        <p><strong>Total:</strong> ${{ invoice.total.toFixed(2) }}</p>
      </div>

      <h3>Line Items</h3>
      <ul class="line-items">
        <li v-for="item in lineItems" :key="item._id">
          {{ item.description }} — {{ item.quantity }} × ${{ item.unitPrice.toFixed(2) }}
        </li>
      </ul>
    </div>

    <!-- Mensaje para factura no encontrada -->
    <p v-else>No invoice found for ID "{{ invoiceId }}".</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const invoiceId   = 'u1-I34562'
const invoice     = ref(null)
const lineItems   = ref([])
const error       = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`/api/invoices/${invoiceId}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const docs = await res.json()

    // Extraemos la factura y las líneas
    invoice.value   = docs.find(d => d.docType === 'invoice') || null
    lineItems.value = docs.filter(d => d.docType === 'lineItem')
  } catch (err) {
    error.value = 'Failed to load invoice: ' + err.message
  }
})

function formatDate(d) {
  return new Date(d).toLocaleDateString()
}
</script>

<style scoped>
.invoices {
  max-width: 700px;
  margin: 2rem auto;
  font-family: sans-serif;
}
.header {
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}
.line-items {
  list-style: none;
  padding: 0;
}
.line-items li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #ddd;
}
.error {
  color: red;
  margin: 1rem 0;
}
</style>
