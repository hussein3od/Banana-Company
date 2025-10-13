<template>
  <header class="magic-header">
    <img src="../images/logo.png" alt="Logo" class="header-logo" />
    <ul class="nav-list" :class="{ open: showMenu }">
      <li>
        <router-link to="/home" class="nav-item" active-class="active">Home</router-link>
      </li>
      <li>
        <router-link to="/aboutUs" class="nav-item" active-class="active">About Us</router-link>
      </li>
      <li>
        <router-link to="/contact" class="nav-item" active-class="active">Contact Us</router-link>
      </li>
      <li class="nav-item">
        <select class="category-select">
          <option hidden>Category ▼</option>
          <option value="Clothes">Clothes</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Others">Others</option>
        </select>
      </li>
    </ul>
    <input type="text" class="search" placeholder="Search products..." />
    <div class="flex">
      <router-link class="cart-router" to="/cart">
        <div class="cart-indicator"
          :style="{ background: cartStore.count > 0 ? 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)' : '' }">
          <svg class="cart-icon-modern" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007.5 17h9a1 1 0 00.85-1.53L17 13M7 13V6a1 1 0 011-1h5a1 1 0 011 1v7" />
          </svg>
          <span class="cart-count-modern">{{ cartStore.count }}</span>
        </div>
      </router-link>
      <img src="../images/avatar.png" alt="avatar" class="avatar" />
      <div class="burger" @click="showMenu = !showMenu">
        <span :class="{ open: showMenu }"></span>
        <span :class="{ open: showMenu }"></span>
        <span :class="{ open: showMenu }"></span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart.js'
const cartStore = useCartStore()
const showMenu = ref(false)
</script>

<style scoped>
.magic-header {
  font-family: Arial, Helvetica, sans-serif;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto 32px auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 40px;
  background: rgba(255,255,255,0.85);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
  border-bottom-left-radius: 32px;
  border-bottom-right-radius: 32px;
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(8px);
  box-sizing: border-box;
}
.header-logo {
  width: 110px;
}
.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 38px;
  height: 38px;
  cursor: pointer;
  z-index: 30;
}
.burger span {
  display: block;
  width: 28px;
  height: 4px;
  margin: 4px 0;
  background: #f97316;
  border-radius: 2px;
  transition: 0.3s;
}
.burger span.open:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}
.burger span.open:nth-child(2) {
  opacity: 0;
}
.burger span.open:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}
.nav-list {
  display: flex;
  gap: 18px;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: center;
}
.nav-list li {
  min-width: fit-content;
}
.nav-list a {
  text-decoration: none !important;
}
.nav-item {
  font-size: 20px;
  font-weight: 600;
  color: #f97316;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 12px;
  background: none;
  border: none;
  transition: background 0.2s, color 0.2s;
  position: relative;
  text-align: center;
  text-decoration: none;
}
.nav-item:hover::after,
.nav-item.active::after,
.nav-item.router-link-active::after,
.nav-item.router-link-exact-active::after {
  content: "";
  display: block;
  height: 4px;
  border-radius: 2px;
  width: 100%;
  margin: 4px auto 0 auto;
  background: linear-gradient(90deg, #fbbf24 0%, #f97316 100%);
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  z-index: 1;
}
.category-select {
  padding: 6px 18px;
  border-radius: 12px;
  border: none;
  font-size: 18px;
  outline: none;
  background: transparent;
  color: #f97316;
  font-weight: 600;
  min-width: 110px;
  cursor: pointer;
  transition: filter 0.2s, box-shadow 0.2s;
  margin-left: 0;
  margin-right: 0;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  position: relative;
}
.category-select:hover {
  filter: brightness(1.1);
}
.search {
  padding: 10px 18px;
  border-radius: 18px;
  border: 1.5px solid #fbbf24cc;
  font-size: 16px;
  outline: none;
  transition: border 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.07);
}
.search:focus {
  border: 2px solid #fd950fcc;
  box-shadow: 0 4px 16px #fbbf2433;
}
.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 2px 8px #fbbf2433;
}
.cart-router {
  text-decoration: none;
}
.cart-indicator {
  position: relative;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #767674 0%, #ffa96e 100%);
  margin-left: 18px;
  margin-right: 8px;
  min-width: 48px;
  justify-content: center;
  gap: 5px;
  border-radius: 10px;
  height: 28px;
  padding: 8px 10px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cart-count-modern {
  color: #fff;
  font-size: 20px;
  font-weight: 900;
  border-radius: 50%;
  width: 28px;
}
.cart-icon-modern {
  width: 38px;
  height: 38px;
  color: #fff
}
.flex {
  display: flex;
  height: 100%;
  justify-content: center;
  align-items: center;
  gap: 23px;
}
@media (max-width: 1200px) {
  .magic-header {
    padding: 19px 16px 15px;
    gap: 12px;
    position: relative;
  }
  .burger {
    display: flex;
  }
  .nav-list {
    display: none;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    background: rgba(255,255,255,0.98);
    position: absolute;
    top: 60px;
    left: 0;
    border-radius: 0 0 18px 18px;
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.10);
    z-index: 25;
    padding: 18px 0 10px 0;
  }
  .nav-list.open {
    display: flex;
  }
  .search {
    width: 300px;
  }
}

@media (max-width: 900px) {
  .magic-header {
    gap: 8px;
    max-width: 100vw;
  }
  .header-logo {
    width: 80px;
  }
  .nav-item {
    font-size: 16px;
    padding: 4px 6px;
    border-radius: 8px;
  }
  .category-select {
    font-size: 14px;
    padding: 4px 8px;
    min-width: 80px;
    border-radius: 8px;
  }
  .search {
    font-size: 14px;
    padding: 8px 10px;
    border-radius: 12px;
  }
  .cart-indicator {
    min-width: 32px;
    height: 22px;
    padding: 4px 6px;
    border-radius: 8px;
    margin-right: 2px;
  }
  .cart-count-modern {
    font-size: 14px;
    width: 18px;
  }
  .cart-icon-modern {
    width: 22px;
    height: 22px;
  }
  .avatar {
    width: 32px;
    height: 32px;
  }
  .flex {
    gap: 10px;
  }
}

@media (max-width: 667px) {
  .search {
    padding: 6px 10px;
    max-width: 175px
  }
  .cart-indicator {
    height: 16px;
    padding: 5px 10px;
    border-radius: 6px;
  }
  .cart-icon-modern {
    width: 18px;
    height: 16px;
  }
  .avatar {
    width: 26px;
    height: 26px;
  }
  .nav-item {
    font-size: 10px;
    padding: 2px 2px;
    border-radius: 4px;
  }
  .category-select {
    font-size: 10px;
    padding: 2px 4px;
    min-width: 40px;
    border-radius: 4px;
  }
  .burger {
    width: 22px;
  }
  .burger span {
    width: 100%;
    height: 3px;
    margin: 3px;
  }
  .flex {
    gap: 4px;
  }
  .nav-list {
    top: 30px;
    padding: 4px 0 2px 0;
    border-radius: 0 0 4px 4px;
    gap: 2px;
  }
}

@media (max-width: 373px) {
  .magic-header {
    padding: 4px 8px;
    gap: 2px;
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
  }
  .search {
    font-size: 11px;
    padding: 4px 8px;
    border-radius: 28px;
  }
  .cart-indicator {
    height: 12px;
    padding: 4px 6px;
    border-radius: 3px;
  }
  .cart-count-modern {
    font-size: 11px;
    width: 9px;
  }
  .cart-icon-modern {
    width: 13px;
    height: 13px;
  }
  .avatar {
    width: 22px;
    height: 22px;
  }
  .nav-item {
    font-size: 7px;
    padding: 1px 1px;
    border-radius: 2px;
  }
  .category-select {
    font-size: 7px;
    padding: 1px 2px;
    min-width: 20px;
    border-radius: 2px;
  }
  .burger {
    width: 12px;
  }
  .burger span {
    width: 100%;
    height: 1.7px;
    margin: 1.3px 0;
  }
  .flex {
    gap: 5px;
  }
  .nav-list {
    top: 38px;
    padding: 2px 0 1px 0;
    border-radius: 0 0 2px 2px;
    gap: 1px;
  }
}

@media (max-width: 667px) {
  .header-logo {
    display: none;
  }
}
</style>