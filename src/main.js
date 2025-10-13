import { createApp } from 'vue'
import App from './App.vue'
import Router from './Router'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
  app.use(Router)
  app.use(pinia)
  app.mount('#app')