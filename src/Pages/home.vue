<template>
  <div class="home-page magic-bg">
    <Header />
    <div v-if="loading" class="products-loading">
      <div class="loading-text">Loading products...</div>
    </div>
    <div v-else class="products-grid">
      <div
        v-for="product in products"
        :key="product.id"
        class="product-card magic-card"
        @click="details(product.id)"
      >
        <div class="product-image-wrapper">
          <img :src="product.image" alt="Product Image" class="product-image special-float" />
        </div>
        <h3 class="product-title">{{ product.title }}</h3>
        <p class="product-price">${{ product.price }}</p>
        <p class="product-creationAt">Added: {{ product.creationAt }}</p>
        <mainBtn @click.stop="cart.addToCart(product)">Add to Cart</mainBtn>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import dayjs from 'dayjs'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Header from '../components/header.vue'
import mainBtn from '../components/main-btn.vue'
import { useCartStore } from "../stores/cart.js"

const cart = useCartStore()
const router = useRouter()
const products = ref([]);
const loading = ref(true);

const getProducts = async () => {
    const response = await axios.get("https://fakestoreapi.com/products")
    products.value = response.data
    for(let i=0; i < products.value.length; i++) {
        const product = products.value[i].creationAt;
        const formated = dayjs(product).format("YYYY-MM-DD");
        products.value[i].creationAt = formated;
    }
    loading.value = false;
}

onMounted(() => {
  getProducts()
})

const details = (id) => {
  router.push(`/product/${id}`)
}
const addToCartAndGo = (product) => {
  cart.addToCart(product)
  router.push('/cart')
}
</script>

<style scoped>
.loading-text {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
  text-align: center;
  font-size: 24px;
  color: #f97316;
  font-weight: 700;
  letter-spacing: 1px;
  animation: blinkText 1.2s infinite;
}
@keyframes blinkText {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.home-page.magic-bg {
  font-family: Arial, Helvetica, sans-serif;
  min-height: 100vh;
  background: linear-gradient(135deg, #e0e7ff 0%, #fdf6e3 100%);
  padding-bottom: 60px;
}
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}
.product-card.magic-card {
  background: linear-gradient(120deg, #fff 60%, #fbbf2422 100%);
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.10);
  border-radius: 24px;
  padding: 28px 18px 22px 18px;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}
.product-card.magic-card:hover {
  transform: translateY(-8px) scale(1.04) rotate(-1deg);
  box-shadow: 0 16px 48px rgba(249, 115, 22, 0.18);
  filter: brightness(1.08) drop-shadow(0 0 12px #fbbf24cc);
}
.product-image-wrapper {
  width: 180px;
  height: 180px;
  margin: 0 auto 18px auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle, #fbbf24cc 0%, #f9731600 80%);
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 4px 16px #fbbf2433;
  position: relative;
}
.product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 50%;
  transition: transform 0.3s;
}
.product-title {
  font-size: 20px;
  font-weight: 700;
  color: #f97316;
  margin: 12px 0 6px 0;
  min-height: 48px;
}
.product-price {
  font-size: 18px;
  color: #444;
  font-weight: 600;
  margin-bottom: 0;
}
.product-creationAt {
  font-size: 14px;
  color: #888;
  margin-top: 4px;
}
@media (max-width: 1100px) {
  .products-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 18px;
    padding: 0 6vw;
  }
  .home-title {
    font-size: 32px;
  }
  .product-image-wrapper {
    width: 120px;
    height: 120px;
  }
}
</style>
