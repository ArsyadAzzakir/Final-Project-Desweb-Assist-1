<script setup>
import { ref } from 'vue'

// --- IMPORT GAMBAR LOKAL ---
// Pastikan nama file sama persis (besar kecil hurufnya)
import step1 from '../assets/step-1.jpg'
import step2 from '../assets/step-2.jpg'
import step3 from '../assets/step-3.jpg'
import step4 from '../assets/step-4.jpg'

// Data langkah-langkah (Steps) - SUDAH DALAM BAHASA INDONESIA
const steps = [
  {
    id: '01',
    title: 'Konsultasi Awal',
    description: 'Langkah pertama menuju kesempurnaan. Temui penjahit kami untuk mendiskusikan kebutuhan (jas, seragam, kemeja) dan gaya impian Anda.',
    image: step1, 
    slug: 'first-consultation'
  },
  {
    id: '02',
    title: 'Pilih Bahan',
    description: 'Tentukan karakter pakaian Anda. Jelajahi katalog kain kami yang luas, mulai dari wol premium, linen, hingga bahan berkualitas tinggi lainnya.',
    image: step2, 
    slug: 'choose-fabric'
  },
  {
    id: '03',
    title: 'Pengukuran & Fitting',
    description: 'Penjahit ahli kami akan mengukur tubuh Anda dengan presisi. Kami tidak hanya fokus pada ukuran, tetapi juga postur dan kenyamanan Anda.',
    image: step3, 
    slug: 'measurement-fitting'
  },
  {
    id: '04',
    title: 'Pesanan Siap',
    description: 'Setelah melalui proses jahit yang teliti, pakaian Anda siap untuk diambil atau dikirim. Dibuat dengan detail dan presisi tinggi khusus untuk Anda.',
    image: step4, 
    slug: 'order-ready'
  }
]

const activeIndex = ref(0)
</script>

<template>
  <section id="services" class="bg-[#F3E5D0] pb-20">
    
    <div class="relative w-full h-[250px] md:h-[350px] overflow-hidden mb-12">
      <img 
        src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1920&auto=format&fit=crop" 
        alt="Service Banner" 
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-black/10 flex items-center justify-center">
        <h2 class="text-4xl md:text-6xl font-oswald font-bold text-white uppercase tracking-widest drop-shadow-md">
          Services
        </h2>
      </div>
    </div>

    <div class="max-w-[1400px] mx-auto px-4 md:px-8">
      <div class="flex flex-col md:flex-row h-[500px] md:h-[600px] gap-4">
        
        <div 
          v-for="(step, index) in steps" 
          :key="step.id"
          @mouseenter="activeIndex = index"
          class="relative rounded-[2rem] overflow-hidden cursor-pointer transition-all duration-700 ease-in-out shadow-xl group"
          :class="activeIndex === index ? 'flex-[3]' : 'flex-[1]'"
        >
          
          <img 
            :src="step.image" 
            :alt="step.title" 
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000"
            :class="activeIndex === index ? 'scale-105' : 'scale-100 grayscale brightness-75'"
          />
          
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>

          <div class="absolute inset-0 p-8 flex flex-col justify-between">
            
            <div class="w-full flex justify-center pt-4 pointer-events-none">
              <div 
                class="flex flex-col items-center gap-4 transition-all duration-500"
                :class="activeIndex === index ? 'opacity-0 -translate-y-10' : 'opacity-100 translate-y-0'"
              >
                <div class="h-16 w-[1px] bg-white/70"></div>
                <h3 class="text-white text-lg font-bold tracking-widest uppercase writing-mode-vertical rotate-180 whitespace-nowrap">
                  {{ step.title }}
                </h3>
              </div>
            </div>

            <div 
               class="absolute bottom-10 left-8 right-8 text-left transition-all duration-700 delay-100 z-20"
               :class="activeIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'"
            >
              <span class="text-white/80 text-xs tracking-widest uppercase mb-2 block">
                 {{ step.title }}
              </span>
              <h3 class="text-white text-3xl md:text-4xl font-oswald font-bold capitalize mb-4 leading-tight">
                {{ step.title }}
              </h3>
              <p class="text-stone-300 text-sm md:text-base mb-6 line-clamp-3 md:line-clamp-none">
                {{ step.description }}
              </p>
              
              <router-link 
                :to="'/service/' + step.slug"
                class="inline-block px-6 py-3 bg-white/20 backdrop-blur-md border border-white/40 rounded-full text-white text-xs font-bold uppercase hover:bg-white hover:text-black transition-colors cursor-pointer relative z-30"
              >
                Selengkapnya
              </router-link>
            </div>

            <div 
              class="absolute bottom-6 left-0 w-full flex justify-center transition-all duration-500 pointer-events-none"
              :class="activeIndex === index ? 'opacity-0 scale-150' : 'opacity-100 scale-100'"
            >
              <span class="text-6xl md:text-7xl font-bold font-outline-2 text-transparent">
                {{ step.id }}
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>

  </section>
</template>

<style scoped>
.font-oswald {
  font-family: 'Oswald', sans-serif;
}
.writing-mode-vertical {
  writing-mode: vertical-rl;
}
.font-outline-2 {
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.8);
  color: transparent;
}
</style>