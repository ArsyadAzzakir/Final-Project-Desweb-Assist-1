import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ServiceDetail from '../views/ServiceDetail.vue'
import Contacts from '../views/Contacts.vue'
import Portfolio from '../views/Portfolio.vue'
import Login from '../views/Login.vue'
import Cart from '../views/Cart.vue'
import Halamanbaru from '../views/Halamanbaru.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/service/:id', name: 'ServiceDetail', component: ServiceDetail },
    { path: '/contacts', name: 'Contacts', component: Contacts },
    { path: '/portfolio', name: 'Portfolio', component: Portfolio },
    { path: '/cart', name: 'Cart', component: Cart },
    { path: '/login', name: 'Login', component: Login },
    { path: '/Halamanbaru', name: 'Halamanbaru', component: Halamanbaru }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return { el: to.hash, behavior: 'smooth' }
        }
        return { top: 0 }
    }
})

export default router