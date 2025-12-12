<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ShoppingCartIcon, UserIcon, MenuIcon, XIcon, LogOutIcon } from 'lucide-vue-next' 
import logoImage from '../assets/logo-alhidayah.png'

import { cartCount } from '../cartStore.js' 
import { authState, logoutUser } from '../authStore.js'

const router = useRouter()
const route = useRoute()
const showUserMenu = ref(false) // Untuk toggle menu dropdown user

// Fungsi Logout
const handleLogout = () => {
  logoutUser()
  showUserMenu.value = false
  alert("Anda telah logout.")
  router.push('/login')
}

// ... (Sisa variabel menuItems, activeIndex dll TETAP SAMA) ...
const menuItems = [
  { name: 'Home', target: 'home', type: 'scroll' },
  { name: 'About Us', target: 'about', type: 'scroll' },
  { name: 'Services', target: 'services', type: 'scroll' },
  { name: 'Portfolio', target: 'portfolio', type: 'page' },
  { name: 'Contacts', target: 'contacts', type: 'page' },
  { name: 'Halamanbaru', target: 'Halamanbaru', type: 'page' }
]
const activeIndex = ref(0) 
const isNavbarVisible = ref(true)
const isMobileMenuOpen = ref(false)

const handleNavigation = (item, index) => {
  activeIndex.value = index
  isMobileMenuOpen.value = false 
  if (item.type === 'page') {
    router.push('/' + item.target)
    return
  }
  if (route.path !== '/') {
    router.push({ path: '/', hash: '#' + item.target })
  } else {
    scrollToSection(item.target)
  }
}

const scrollToSection = (targetId) => {
  if (targetId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    const element = document.getElementById(targetId)
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100 
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }
}

let lastScrollY = 0
const handleScroll = () => {
  const currentScrollY = window.scrollY
  if (currentScrollY < 50) {
    isNavbarVisible.value = true
    return
  }
  if (currentScrollY < lastScrollY) {
    isNavbarVisible.value = true
  } else {
    if (!isMobileMenuOpen.value) {
      isNavbarVisible.value = false
    }
  }
  lastScrollY = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav 
    class="fixed top-0 left-0 w-full z-50 transition-transform duration-500 ease-in-out bg-[#F3E5D0]/95 backdrop-blur-sm shadow-sm"
    :class="[isNavbarVisible ? 'translate-y-0' : '-translate-y-full']"
  >
    <div class="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">

      <div 
        class="flex items-center gap-3 cursor-pointer group z-50"
        @click="handleNavigation({target:'home', type:'scroll'}, 0)"
      >
        <img :src="logoImage" alt="Alhidayah Logo" class="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:scale-110 transition-transform duration-300"/>
        <div class="flex flex-col">
          <span class="text-xl md:text-2xl font-oswald font-bold text-[#3E2723] tracking-wide leading-none uppercase">Alhidayah</span>
          <span class="text-[0.6rem] md:text-xs text-[#3E2723]/70 tracking-[0.25em] uppercase font-medium mt-1">Collection</span>
        </div>
      </div>

      <ul class="hidden lg:flex space-x-8">
        <li v-for="(item, index) in menuItems" :key="index" @click="handleNavigation(item, index)" class="cursor-pointer relative group">
          <span class="text-sm font-bold text-[#3E2723] hover:text-black transition-colors duration-300 uppercase tracking-wider" :class="activeIndex === index ? 'text-black' : 'text-[#3E2723]/80'">{{ item.name }}</span>
          <span class="absolute -bottom-1 left-0 h-0.5 bg-[#3E2723] transition-all duration-300" :class="activeIndex === index ? 'w-full' : 'w-0 group-hover:w-full'"></span>
        </li>
      </ul>

      <div class="flex items-center gap-4 lg:gap-8 z-50">
        
        <div class="flex items-center gap-4">
          
          <div 
            class="relative group cursor-pointer" 
            @click="router.push('/cart')"
          >
            <ShoppingCartIcon class="w-5 h-5 text-[#3E2723] group-hover:text-black group-hover:scale-110 transition-transform" />
            <span v-if="cartCount > 0" class="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-bounce">{{ cartCount }}</span>
          </div>

          <div class="relative">
            <UserIcon 
              v-if="!authState.isAuthenticated"
              class="w-5 h-5 text-[#3E2723] hover:text-black cursor-pointer hover:scale-110 transition-transform" 
              @click="router.push('/login')"
            />

            <div 
              v-else 
              class="flex items-center gap-2 cursor-pointer group"
              @click="showUserMenu = !showUserMenu"
            >
              <div class="w-6 h-6 rounded-full bg-[#3E2723] text-[#F3E5D0] flex items-center justify-center font-bold text-xs">
                {{ authState.user.name.charAt(0).toUpperCase() }}
              </div>
              <div 
                v-if="showUserMenu"
                class="absolute top-full right-0 mt-3 w-40 bg-white rounded-xl shadow-xl overflow-hidden py-2 border border-stone-100"
              >
                <div class="px-4 py-2 border-b border-stone-100">
                  <p class="text-xs text-stone-400 font-bold uppercase">Signed in as</p>
                  <p class="text-sm font-bold text-[#3E2723] truncate">{{ authState.user.name }}</p>
                </div>
                <button 
                  @click="handleLogout"
                  class="w-full text-left px-4 py-2 text-red-500 hover:bg-stone-50 text-sm font-bold flex items-center gap-2"
                >
                  <LogOutIcon class="w-4 h-4" /> Logout
                </button>
              </div>
            </div>
          </div>
          
        </div>

        <div class="hidden lg:block w-[1px] h-6 bg-[#3E2723]/20"></div>

        <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="lg:hidden text-[#3E2723] hover:text-black focus:outline-none">
          <MenuIcon v-if="!isMobileMenuOpen" class="w-7 h-7" />
          <XIcon v-else class="w-7 h-7" />
        </button>

      </div>
    </div>

    <Transition name="slide-down">
      <div v-if="isMobileMenuOpen" class="lg:hidden absolute top-full left-0 w-full bg-[#F3E5D0] shadow-xl border-t border-[#3E2723]/10">
        <ul class="flex flex-col p-6 space-y-4">
          <li v-for="(item, index) in menuItems" :key="index" @click="handleNavigation(item, index)" class="cursor-pointer border-b border-[#3E2723]/10 pb-2">
            <span class="text-base font-bold text-[#3E2723] uppercase tracking-wider block" :class="activeIndex === index ? 'text-black pl-2 border-l-4 border-[#3E2723]' : ''">{{ item.name }}</span>
          </li>
          <li v-if="authState.isAuthenticated" @click="handleLogout" class="cursor-pointer border-b border-[#3E2723]/10 pb-2 text-red-500 font-bold uppercase tracking-wider">
             Logout ({{ authState.user.name }})
          </li>
          <li v-else @click="router.push('/login')" class="cursor-pointer border-b border-[#3E2723]/10 pb-2 font-bold text-[#3E2723] uppercase tracking-wider">
             Login / Register
          </li>
        </ul>
      </div>
    </Transition>

  </nav>
</template>

<style scoped>
.font-oswald { font-family: 'Oswald', sans-serif; }
.slide-down-enter-active, .slide-down-leave-active { transition: all 0.3s ease-out; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-20px); }
</style>