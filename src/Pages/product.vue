<template>
  <div class="product-details-bg">
    <div class="header-wrapper">
      <Header />
    </div>
    <div v-if="currentProduct && currentProduct.title" class="product-details-card">
      <div class="product-details-img-section">
        <img :src="currentProduct.image" alt="Product Image" class="product-details-img" />
      </div>
      <div class="product-details-info">
        <h1 class="product-details-title">{{ currentProduct.title }}</h1>
        <p class="product-details-price">${{ currentProduct.price }}</p>
        <p class="product-details-category"><b>Category:</b> {{ currentProduct.category?.name }}</p>
        <p class="product-details-date"><b>Created:</b> {{ currentProduct.creationAt }}</p>
        <p class="product-details-desc">{{ currentProduct.description }}</p>
        <button class="add-to-cart-btn" @click.stop="cart.addToCart(currentProduct)">Add to Cart</button>
      </div>
    </div>
    <div v-else class="product-details-loading">
      <div class="loading-text">Loading...</div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import axios from 'axios'
import dayjs from 'dayjs'
import { ref, onMounted } from 'vue'
import Header from '../components/header.vue'
import { useCartStore } from "../stores/cart.js"
const cart = useCartStore()

const route = useRoute()
const productID = Number(route.params.id)
const currentProduct = ref({})

const getDetails = async () => {
    const response = await axios.get("https://fakestoreapi.com/products")
    const products = response.data
    const product = products.find(p => p.id === productID)
    if (product) {
        currentProduct.value = product
        const formated = dayjs(currentProduct.value.creationAt).format("YYYY-MM-DD");
        currentProduct.value.creationAt = formated;
    }
}

const addToCart = (product) => {
  // Placeholder: Replace with your cart logic (e.g., Vuex, Pinia, localStorage, emit, etc.)
  alert(`Added '${product.title}' to cart!`)
}

onMounted(() => {
  getDetails()
})
</script>

<style scoped>
.product-details-bg {
  min-height: 100vh;
  background: linear-gradient(135deg, #e0e7ff 0%, #fdf6e3 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  font-family: Arial, Helvetica, sans-serif;
  padding: 0 0 40px 0;
}
.header-wrapper {
  width: 100vw;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 100;
  background: transparent;
  display: flex;
  justify-content: center;
  margin-bottom: 32px;
}
.product-details-card {
  background: #fff;
  border-radius: 32px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.12);
  display: flex;
  flex-direction: row;
  gap: 40px;
  padding: 48px 36px;
  max-width: 900px;
  width: 100%;
  align-items: flex-start;
}
.product-details-img-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-details-img {
  width: 320px;
  height: 320px;
  object-fit: contain;
  border-radius: 24px;
  box-shadow: 0 4px 16px #fbbf2433;
  border: 4px solid #fbbf24cc;
  background: #fff;
}
.product-details-info {
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.product-details-title {
  font-size: 36px;
  font-weight: 800;
  color: #f97316;
  margin-bottom: 8px;
  letter-spacing: 1px;
}
.product-details-price {
  font-size: 28px;
  color: #fbbf24;
  font-weight: 700;
  margin-bottom: 0;
}
.product-details-category, .product-details-date {
  font-size: 18px;
  color: #444;
  margin-bottom: 0;
}
.product-details-desc {
  font-size: 18px;
  color: #222;
  margin-top: 12px;
  line-height: 1.6;
}
.product-details-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #f97316;
  font-weight: 700;
  text-align: center;
  margin-top: 80px;
  min-height: 320px;
}
.loading-text {
  font-size: 28px;
  color: #f97316;
  font-weight: 700;
  letter-spacing: 2px;
  animation: blinkText 1.2s infinite;
}
@keyframes blinkText {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
.add-to-cart-btn {
  margin-top: 18px;
  padding: 14px 36px;
  background: linear-gradient(90deg, #fbbf24 0%, #f97316 100%);
  color: #fff;
  font-size: 20px;
  font-weight: 700;
  border: none;
  border-radius: 16px;
  box-shadow: 0 2px 8px #fbbf2433;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  letter-spacing: 1px;
}
.add-to-cart-btn:hover {
  background: linear-gradient(90deg, #f97316 0%, #fbbf24 100%);
  transform: translateY(-2px) scale(1.04);
}
@media (max-width: 1030px) {
  .product-details-card {
    max-width: 800px;
  }
}
@media (max-width: 900px) {
  .product-details-card {
    flex-direction: column;
    align-items: center;
    padding: 24px 8vw;
    gap: 24px;
    width: 80%
  }
  .product-details-img {
    width: 90vw;
    max-width: 320px;
    height: auto;
  }
  .product-details-info {
    gap: 10px;
  }
  .product-details-price {
      margin-top: 0;
  }
}
</style>
