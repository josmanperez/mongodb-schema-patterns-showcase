<template>
  <div class="container">
    <nav class="nav">
      <router-link to="/">Products</router-link>
      <router-link to="/cart">My Cart</router-link>
      <router-link to="/Invoices">Invoices</router-link>
    </nav>
    <router-view/>
  </div>
</template>

<script setup>
// No es necesario más lógica aquí
</script>

<style>
.container { max-width: 700px; margin: 2rem auto; font-family: sans-serif; }
.nav { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
.nav a.router-link-active { font-weight: bold; }
</style>
