<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeftIcon } from 'lucide-vue-next'

// Import gambar langkah-langkah dari assets (sesuai struktur folder kamu)
import step1Img from '../assets/step-1.jpg'
import step2Img from '../assets/step-2.jpg'
import step3Img from '../assets/step-3.jpg'
import step4Img from '../assets/step-4.jpg'

const router = useRouter()

// Data Langkah-Langkah (The Bespoke Journey)
const steps = [
  {
    id: 1,
    title: "KONSULTASI",
    description: "Kami memulai dengan memahami gaya hidup, preferensi, dan tujuan penggunaan pakaian Anda.",
    points: [
      "Diskusi mendalam mengenai kebutuhan acara, iklim, dan perawatan.",
      "Saran pemilihan kain berdasarkan berat, anyaman, dan jatuhnya kain.",
      "Rekomendasi siluet (bahu, dada, lebar kerah) yang sesuai postur.",
      "Pengambilan ukuran tubuh dan catatan postur untuk keseimbangan."
    ],
    image: step1Img
  },
  {
    id: 2,
    title: "POLA & PEMOTONGAN",
    description: "Penjahit kami membuat pola unik (unique pattern) yang menghormati postur dan proporsi tubuh Anda.",
    points: [
      "Pembuatan pola depan/belakang dengan keseimbangan tinggi bahu.",
      "Pemilihan lapisan dalam (canvas/lining) yang sesuai dengan karakter kain.",
      "Penempatan saku dan bentuk kerah dikonfirmasi di atas kertas.",
      "Kain ditandai dan dipotong secara manual (hand-cut) mengikuti pola."
    ],
    image: step2Img
  },
  {
    id: 3,
    title: "PENGEPASAN (FITTING)",
    description: "Pengepasan pertama dengan jahitan sementara untuk menyempurnakan bentuk, panjang, dan jatuhnya kain.",
    points: [
      "Pengecekan lingkar kerah, ekspresi bahu, dan kenyamanan dada.",
      "Penyempurnaan lekukan pinggang dan keseimbangan untuk tampilan rapi.",
      "Konfirmasi panjang lengan, manset, dan jatuhnya celana.",
      "Menandai perubahan langsung pada pakaian untuk dikerjakan ulang."
    ],
    image: step3Img
  },
  {
    id: 4,
    title: "PENYELESAIAN AKHIR",
    description: "Sentuhan akhir dengan tangan menyatukan segalanya untuk keawetan dan keanggunan yang tenang.",
    points: [
      "Pelapisan kanvas (canvas padded) dikerjakan tangan agar kerah jatuh natural.",
      "Lubang kancing dipotong dan dijahit tangan untuk detail presisi.",
      "Pemasangan kancing tanduk/premium dengan teknik khusus agar kuat.",
      "Setrika akhir (final press) untuk garis yang bersih dan bentuk tahan lama."
    ],
    image: step4Img
  }
]

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>

<template>
  <div class="min-h-screen bg-[#F3E5D0]">
    
    <div class="h-24"></div>

    <div class="max-w-[1400px] mx-auto px-6 md:px-12 py-12 text-center">
      <button 
        @click="router.back()" 
        class="mb-8 flex items-center justify-center gap-2 text-[#3E2723]/60 hover:text-[#3E2723] transition-colors mx-auto"
      >
        <ArrowLeftIcon class="w-5 h-5" />
        <span class="font-bold uppercase tracking-widest text-xs">Kembali</span>
      </button>

      <h1 class="text-5xl md:text-6xl font-oswald font-bold text-[#3E2723] uppercase mb-6">
        Proses Bespoke Alhidayah
      </h1>
      <div class="w-24 h-1 bg-[#3E2723] mx-auto mb-6 rounded-full"></div>
      <p class="text-stone-600 max-w-2xl mx-auto text-lg leading-relaxed font-serif italic">
        "Sebuah proses empat langkah yang menempatkan kenyamanan dan kualitas sebagai pusat dari setiap keputusan—jahitan tenang dan abadi yang dibuat untuk cara Anda menjalani hidup."
      </p>
    </div>

    <div class="max-w-[1200px] mx-auto px-6 md:px-12 pb-32 space-y-24 md:space-y-32">
      
      <div 
        v-for="(step, index) in steps" 
        :key="step.id"
        class="flex flex-col md:flex-row items-center gap-12 md:gap-24"
        :class="index % 2 === 1 ? 'md:flex-row-reverse' : ''" 
      >
        <div class="flex-1 w-full relative group">
          <div class="absolute top-6 left-6 z-10 bg-[#B08968] text-white px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] shadow-lg">
            Step {{ step.id }}
          </div>
          
          <div class="overflow-hidden rounded-[2rem] shadow-2xl aspect-[4/3] bg-stone-200">
            <img 
              :src="step.image" 
              :alt="step.title" 
              class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          
          <div class="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#3E2723]/20 rounded-[2rem] -z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
        </div>

        <div class="flex-1 w-full text-[#3E2723]">
          <h2 class="text-4xl font-oswald font-bold uppercase mb-6">{{ step.title }}</h2>
          <p class="text-lg text-stone-700 mb-8 italic font-serif leading-relaxed">
            {{ step.description }}
          </p>
          
          <ul class="space-y-4">
            <li 
              v-for="(point, idx) in step.points" 
              :key="idx"
              class="flex items-start gap-4 group/point"
            >
              <div class="mt-2 w-2 h-2 rounded-full bg-[#B08968] group-hover/point:scale-150 transition-transform"></div>
              <span class="text-stone-600 font-medium leading-relaxed">{{ point }}</span>
            </li>
          </ul>

          <div class="mt-8 pt-8 border-l-2 border-[#B08968]/30 pl-6 text-sm text-stone-500 italic font-serif">
            Tahap ini memastikan arsitektur pakaian terbentuk sempurna sebelum dilanjutkan.
          </div>
        </div>
      </div>

    </div>

    <div class="bg-[#3E2723] py-24 px-6 relative overflow-hidden">
      <div class="absolute inset-0 bg-black/20 pattern-grid opacity-10"></div>
      
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <h2 class="text-4xl md:text-5xl font-oswald font-bold text-[#F3E5D0] uppercase mb-6">
          Siap Memulai Perjalanan Anda?
        </h2>
        <p class="text-white/80 text-xl font-serif italic mb-12 max-w-2xl mx-auto">
          Temui penjahit kami, rasakan kualitas kainnya, dan mulailah membuat pola unik Anda sendiri.
        </p>
        
        <button 
          @click="router.push('/contacts')"
          class="bg-[#B08968] text-white px-12 py-5 rounded-sm font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-[#3E2723] transition-all duration-300 shadow-2xl transform hover:-translate-y-1"
        >
          Buat Janji Temu
        </button>
      </div>
    </div>

  </div>
</template>

<style scoped>
.font-oswald { font-family: 'Oswald', sans-serif; }
.pattern-grid {
  background-image: radial-gradient(#ffffff 1px, transparent 1px);
  background-size: 20px 20px;
}
</style>