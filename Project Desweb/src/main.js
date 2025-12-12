import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // <-- Pastikan ini ada

const app = createApp(App)

app.use(router) // <-- Pastikan ini ada SEBELUM mount
app.mount('#app')