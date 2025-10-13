<script setup>
import { useCartStore } from '../stores/cart.js'
import { computed } from 'vue'
const cartStore = useCartStore()

const clearCart = () => {
  cartStore.clearCart()
}
const removeFromCart = (index) => {
  const product = cartStore.products[index]
  if (product && product.id !== undefined) {
    cartStore.removeFromCart(product.id)
  }
}

const totalPrice = computed(() => {
  return cartStore.products.reduce((sum, p) => sum + (Number(p.price) || 0), 0)
})
</script>

<template>
  <div class="cart-page magic-bg">
    <Header />
    <div class="cart-container">
      <h1 class="cart-title">🛒 My Cart</h1>

      <div v-if="cartStore.products.length === 0" class="cart-empty">
        <p>Your cart is empty.</p>
      </div>
      <div v-else>
        <div class="cart-list">
          <div
            v-for="(product, index) in cartStore.products"
            :key="index"
            class="cart-item magic-card"
          >
            <img
              :src="product.images ? product.images[0] : ''"
              alt="Product Image"
              class="cart-product-image"
            />
            <div class="cart-product-info">
              <h3 class="cart-product-title">{{ product.title || product.name }}</h3>
              <p class="cart-product-price">${{ product.price }}</p>
            </div>
            <button class="remove-btn" @click="removeFromCart(index)">
              🗑️ Remove
            </button>
          </div>
        </div>
        <button class="main-btn remove-all-btn" @click="clearCart">
          🗑️ Remove All
        </button>
  <p class="cart-total">Total items: {{ cartStore.products.length }}</p>
  <p class="cart-total">Total price: ${{ totalPrice.toFixed(2) }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-page.magic-bg {
  font-family: Arial, Helvetica, sans-serif;
  min-height: 100vh;
  background: linear-gradient(135deg, #e0e7ff 0%, #fdf6e3 100%);
  padding-bottom: 60px;
}
.cart-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 32px 18px 0 18px;
}
.cart-title {
  font-size: 32px;
  font-weight: 700;
  color: #f97316;
  margin-bottom: 24px;
  text-align: center;
}
.cart-empty {
  text-align: center;
  color: #888;
  font-size: 20px;
  margin-top: 60px;
}
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin-bottom: 24px;
}
.cart-item.magic-card {
  display: flex;
  align-items: center;
  background: linear-gradient(120deg, #fff 60%, #fbbf2422 100%);
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.10);
  border-radius: 18px;
  padding: 18px 16px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.cart-product-image {
  width: 90px;
  height: 90px;
  object-fit: contain;
  border-radius: 16px;
  margin-right: 22px;
  background: #fbbf2433;
  box-shadow: 0 2px 8px #fbbf2433;
}
.cart-product-info {
  flex: 1;
}
.cart-product-title {
  font-size: 20px;
  font-weight: 700;
  color: #f97316;
  margin-bottom: 6px;
}
.cart-product-price {
  font-size: 18px;
  color: #444;
  font-weight: 600;
}
.remove-btn {
  background: #fff0;
  color: #f97316;
  border: 2px solid #f97316;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-left: 18px;
  transition: background 0.2s, color 0.2s;
}
.remove-btn:hover {
  background: #f97316;
  color: #fff;
}
.main-btn.remove-all-btn {
  display: block;
  margin: 0 auto 18px auto;
  background: #f97316;
  color: #fff;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  padding: 12px 32px;
  font-size: 18px;
  cursor: pointer;
  transition: background 0.2s;
}
.main-btn.remove-all-btn:hover {
  background: #ea580c;
}
.cart-total {
  text-align: center;
  font-size: 18px;
  color: #444;
  margin-top: 12px;
}
@media (max-width: 700px) {
  .cart-container {
    padding: 12px 2vw 0 2vw;
  }
  .cart-item.magic-card {
    flex-direction: column;
    align-items: flex-start;
    padding: 14px 8px;
  }
  .cart-product-image {
    margin-right: 0;
    margin-bottom: 10px;
  }
}
</style>