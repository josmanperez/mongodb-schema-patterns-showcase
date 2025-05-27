import { createRouter, createWebHistory } from 'vue-router'
import Products from '../components/Products.vue'
import Cart     from '../components/Cart.vue'
import Invoices from '../components/Invoices.vue';

const routes = [
  { path: '/',     name: 'Products', component: Products },
  { path: '/cart', name: 'Cart',     component: Cart },
  { path: '/invoices', component: Invoices }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
