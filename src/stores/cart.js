import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    count: 0,
    products: [],
  }),
  actions: {
    addToCart(product) {
      this.products.push(product);
      this.count++;
    },
    removeFromCart(productId) {
      this.products = this.products.filter(p => p.id !== productId);
      this.count = this.products.length;
    },
    clearCart() {
      this.products = [];
      this.count = 0;
    }
  },
  persist: true
});
