<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { UserIcon, EyeIcon, EyeOffIcon } from 'lucide-vue-next'
// IMPORT FUNGSI LOGIN DARI STORE
import { loginUser } from '../authStore.js' 

const router = useRouter()

// State Form
const username = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)
const activeTab = ref('login')

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

// FUNGSI LOGIN YANG DIUPDATE
const handleLogin = () => {
  if (!username.value || !password.value) {
    alert("Harap isi username dan password!")
    return
  }

  // Panggil fungsi global untuk simpan akun
  loginUser(username.value)

  alert(`Login Berhasil! Selamat datang, ${username.value}.`)
  router.push('/') // Kembali ke home
}
</script>

<template>
  <div class="min-h-screen bg-[#F3E5D0] flex items-center justify-center px-4 pt-20">
    <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-2xl">
      
      <div class="flex justify-center mb-6">
        <div class="p-4 bg-[#F3E5D0] rounded-full">
          <UserIcon class="w-8 h-8 text-[#3E2723]" stroke-width="2" />
        </div>
      </div>

      <div class="flex mb-8 border-b border-[#3E2723]/20">
        <button 
          @click="activeTab = 'login'"
          class="flex-1 pb-3 text-lg font-oswald font-bold tracking-wider transition-all uppercase border-b-2"
          :class="activeTab === 'login' ? 'border-[#3E2723] text-[#3E2723]' : 'border-transparent text-[#3E2723]/40 hover:text-[#3E2723]/70'"
        >
          Login
        </button>
        <button 
          @click="activeTab = 'register'"
          class="flex-1 pb-3 text-lg font-oswald font-bold tracking-wider transition-all uppercase border-b-2"
          :class="activeTab === 'register' ? 'border-[#3E2723] text-[#3E2723]' : 'border-transparent text-[#3E2723]/40 hover:text-[#3E2723]/70'"
        >
          Register
        </button>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-[#3E2723] font-bold text-sm uppercase tracking-wider mb-2">Username or email *</label>
          <input v-model="username" type="text" class="w-full border border-[#3E2723]/30 rounded-lg p-3 text-[#3E2723] focus:outline-none focus:border-[#3E2723] focus:ring-1 focus:ring-[#3E2723] transition-all bg-[#F3E5D0]/10" placeholder="Enter your username" />
        </div>

        <div>
          <label class="block text-[#3E2723] font-bold text-sm uppercase tracking-wider mb-2">Password *</label>
          <div class="relative">
            <input v-model="password" :type="showPassword ? 'text' : 'password'" class="w-full border border-[#3E2723]/30 rounded-lg p-3 pr-10 text-[#3E2723] focus:outline-none focus:border-[#3E2723] focus:ring-1 focus:ring-[#3E2723] transition-all bg-[#F3E5D0]/10" placeholder="Enter your password" />
            <button type="button" @click="togglePassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-[#3E2723]/50 hover:text-[#3E2723]">
              <EyeIcon v-if="!showPassword" class="w-5 h-5" />
              <EyeOffIcon v-else class="w-5 h-5" />
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <input id="remember" v-model="rememberMe" type="checkbox" class="w-4 h-4 accent-[#3E2723] border-[#3E2723]/30 rounded cursor-pointer" />
          <label for="remember" class="text-[#3E2723]/80 text-sm cursor-pointer select-none">Remember me</label>
        </div>

        <button type="submit" class="w-full bg-[#3E2723] text-white py-4 rounded-xl font-oswald font-bold text-lg uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-[#3E2723]/20">
          {{ activeTab === 'login' ? 'Login' : 'Register' }}
        </button>

        <div class="text-center">
          <a href="#" class="text-sm text-[#3E2723]/60 hover:text-[#3E2723] underline decoration-dotted transition-colors">Lost your password?</a>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.font-oswald { font-family: 'Oswald', sans-serif; }
</style>