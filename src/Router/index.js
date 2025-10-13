import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../Pages/Landing.vue'
import login from '../Pages/login.vue'
import signup from '../Pages/signup.vue'
import home from '../Pages/home.vue'
import product from '../Pages/product.vue'
import aboutUs from '@/Pages/aboutUs.vue'
import cart from '@/Pages/cart.vue'


const routes = [
  { path: '/', component: Landing },
  { path: '/login', component: login },
  { path: '/signup', component: signup },
  { path: '/home', component: home },
  { path: '/product/:id', component: product, props: true },
  { path: '/aboutUs', component: aboutUs },
  { path: '/cart', component: cart }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router