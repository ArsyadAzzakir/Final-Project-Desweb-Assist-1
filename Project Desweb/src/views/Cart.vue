<script setup>
import { computed } from 'vue'
import { cartState } from '../cartStore.js' // Import data keranjang
import { TrashIcon, ArrowLeftIcon } from 'lucide-vue-next'
import { useRouter } from 'vue-router'

const router = useRouter()

// Hitung Total Harga
const totalPrice = computed(() => {
  return cartState.items.reduce((sum, item) => sum + item.price, 0)
})

// Fungsi Hapus Item
const removeItem = (index) => {
  cartState.items.splice(index, 1)
}

// --- FUNGSI CHECKOUT BARU ---
const handleCheckout = () => {
  // 1. Tampilkan Pesan Alert (Seperti yang diminta)
  alert("Checkout Berhasil! Pesanan Anda telah kami terima. Terima kasih telah berbelanja.")

  // 2. Kosongkan Keranjang (Clear Cart)
  // Menggunakan splice agar reaktivitas Vue tetap terjaga
  cartState.items.splice(0, cartState.items.length)
  
  // Opsi Tambahan: Arahkan kembali ke halaman Portfolio atau Home jika diinginkan
  // router.push('/portfolio') 
}
</script>

<template>
  <div class="min-h-screen bg-[#F3E5D0] pt-32 pb-20 px-4 md:px-12">
    
    <div class="max-w-4xl mx-auto">
      
      <div class="flex items-center gap-4 mb-8">
        <button @click="router.back()" class="p-2 hover:bg-stone-200 rounded-full transition">
          <ArrowLeftIcon class="w-6 h-6 text-[#3E2723]" />
        </button>
        <h1 class="text-4xl font-oswald font-bold text-[#3E2723] uppercase">Shopping Cart</h1>
      </div>

      <div v-if="cartState.items.length === 0" class="text-center py-20 bg-white rounded-3xl shadow-sm">
        <p class="text-xl text-stone-400 font-bold uppercase mb-4">Your cart is empty</p>
        <button @click="router.push('/portfolio')" class="bg-[#3E2723] text-white px-8 py-3 rounded-full font-bold uppercase text-sm tracking-widest hover:bg-black transition">
          Browse Portfolio
        </button>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="lg:col-span-2 space-y-4">
          <div 
            v-for="(item, index) in cartState.items" 
            :key="index"
            class="bg-white p-4 rounded-2xl shadow-sm flex gap-4 items-center"
          >
            <img :src="item.image" class="w-20 h-20 object-cover rounded-xl bg-stone-100" />
            
            <div class="flex-1">
              <h3 class="font-oswald font-bold text-[#3E2723] uppercase text-lg leading-none mb-1">{{ item.title }}</h3>
              <p class="text-xs text-stone-500 font-bold uppercase tracking-wider mb-1">{{ item.subtitle }}</p>
              <div class="text-xs text-stone-400">
                Size Profile: <span class="text-[#3E2723] font-bold">{{ item.customDetails.sizeName || 'Standard' }}</span>
              </div>
            </div>

            <div class="text-right">
              <p class="font-bold text-[#3E2723] mb-2">Rp {{ item.price.toLocaleString() }}</p>
              <button @click="removeItem(index)" class="text-red-400 hover:text-red-600">
                <TrashIcon class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="bg-white p-6 rounded-3xl shadow-sm sticky top-32">
            <h3 class="font-oswald font-bold text-xl text-[#3E2723] uppercase mb-6">Order Summary</h3>
            
            <div class="flex justify-between mb-4 text-stone-600 font-bold text-sm">
              <span>Total Items</span>
              <span>{{ cartState.items.length }}</span>
            </div>
            
            <div class="w-full h-[1px] bg-stone-100 my-4"></div>

            <div class="flex justify-between mb-8 text-xl font-bold text-[#3E2723]">
              <span>Total</span>
              <span>Rp {{ totalPrice.toLocaleString() }}</span>
            </div>

            <button 
              @click="handleCheckout"
              class="w-full py-4 bg-[#3E2723] text-white rounded-xl font-bold uppercase text-sm tracking-widest hover:bg-black transition shadow-lg shadow-[#3E2723]/30"
            >
              Checkout
            </button>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<style scoped>
.font-oswald { font-family: 'Oswald', sans-serif; }
</style>