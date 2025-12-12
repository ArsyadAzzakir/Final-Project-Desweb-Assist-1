<script setup>
import { ref, computed, reactive } from 'vue'
import { XIcon, ShoppingBagIcon } from 'lucide-vue-next'
// IMPOR FUNGSI GLOBAL STORE
import { addToCartGlobal } from '../cartStore.js' 

// --- 1. DATA PORTOFOLIO (KHAS INDONESIA) ---
const allWorks = [
  // --- KATEGORI: SERAGAM (UNIFORMS) ---
  {
    id: 1,
    category: 'uniforms',
    title: 'Seragam Sekolah SMA',
    subtitle: 'Bahan Famatex Asli',
    price: 250000,
    image: 'https://images.unsplash.com/photo-1610458382575-dac0961cfc09?q=80&w=687&auto=format&fit=crop'
  },
  {
    id: 2,
    category: 'uniforms',
    title: 'Seragam PDH Pemda/PNS',
    subtitle: 'Warna Khaki Standar',
    price: 450000,
    image: 'https://images.unsplash.com/photo-1624471693771-147fdae4b3e5?q=80&w=1170&auto=format&fit=crop'
  },
  {
    id: 3,
    category: 'uniforms',
    title: 'Seragam Polisi (POLRI)',
    subtitle: 'Bahan Portofino/Wool',
    price: 850000,
    image: 'https://images.unsplash.com/photo-1624719011896-c04384383124?q=80&w=627&auto=format&fit=crop'
  },
  {
    id: 4,
    category: 'uniforms',
    title: 'Seragam TNI AD (Loreng)',
    subtitle: 'Ripstop Standar Militer',
    price: 950000,
    image: 'https://images.unsplash.com/photo-1627856702993-d07e9f8ebd19?q=80&w=1170&auto=format&fit=crop'
  },
  {
    id: 5,
    category: 'uniforms',
    title: 'Seragam Pramuka Lengkap',
    subtitle: 'Bahan Rapilo',
    price: 300000,
    image: 'https://images.unsplash.com/photo-1624959800748-bc505a80bff5?q=80&w=1170&auto=format&fit=crop'
  },

  // --- KATEGORI: BATIK & TRADITIONAL ---
  {
    id: 6,
    category: 'traditional',
    title: 'Kemeja Batik Tulis Sutra',
    subtitle: 'Motif Parang Premium',
    price: 2500000,
    image: 'https://images.unsplash.com/photo-1569084755066-cbff1d9fd473?q=80&w=735&auto=format&fit=crop'
  },
  {
    id: 7,
    category: 'traditional',
    title: 'Kebaya Wisuda Modern',
    subtitle: 'Brocade & Payet Jepang',
    price: 1800000,
    image: 'https://images.unsplash.com/photo-1724985975331-64eb105ff20b?q=80&w=627&auto=format&fit=crop'
  },
  {
    id: 8,
    category: 'traditional',
    title: 'Seragam Batik KORPRI',
    subtitle: 'Bahan Katun 40s/50s',
    price: 350000,
    image: 'https://rumahjahit.com/wp-content/uploads/2024/08/Batik-Korpri-Konveksi-Seragam-PNS-scaled.jpg'
  },
  {
    id: 9,
    category: 'traditional',
    title: 'Beskap Jawa Lengkap',
    subtitle: 'Setelan Adat Pernikahan',
    price: 3200000,
    image: 'https://images.unsplash.com/photo-1559667410-3395f288b381?q=80&w=723&auto=format&fit=crop'
  },

  // --- KATEGORI: BUSANA MUSLIM ---
  {
    id: 10,
    category: 'religious',
    title: 'Baju Koko Premium',
    subtitle: 'Katun Toyobo Putih',
    price: 450000,
    image: 'https://jobb.co.id/wp-content/uploads/2024/02/246283ed-9960-4f61-aa16-7c0f0f0758ec.jpg'
  },
  {
    id: 11,
    category: 'religious',
    title: 'Gamis Syar\'i Set',
    subtitle: 'Bahan Wolfis Premium',
    price: 550000,
    image: 'https://images.unsplash.com/photo-1700748910972-1978af2203d3?q=80&w=687&auto=format&fit=crop'
  },

  // --- KATEGORI: FORMAL ---
  {
    id: 12,
    category: 'formal',
    title: 'Jas Formal Hitam',
    subtitle: 'Wol Italia (Wedding/Kantor)',
    price: 3800000,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop'
  }
]

const currentFilter = ref('all')
const categories = [
  { label: 'Semua', value: 'all' },
  { label: 'Seragam & Dinas', value: 'uniforms' }, 
  { label: 'Batik & Kebaya', value: 'traditional' }, 
  { label: 'Busana Muslim', value: 'religious' }, 
  { label: 'Formal & Jas', value: 'formal' } 
]

const filteredWorks = computed(() => {
  if (currentFilter.value === 'all') return allWorks
  return allWorks.filter(work => work.category === currentFilter.value)
})

// --- 2. LOGIKA CUSTOM WIZARD ---

const isModalOpen = ref(false)
const currentStep = ref(0)
const selectedItem = ref(null)

const customizationData = reactive({
  style: '',
  bodyShape: '',
  shoulder: '',
  collarSize: '',
  fitPreference: '',
  watch: '',
  measurements: {
    height: 170,
    weight: 70,
    age: 30
  },
  sizeName: ''
})

const wizardSteps = [
  {
    title: "YOUR STYLE, YOUR FIT",
    question: "Do you wear your shirts tucked or untucked?",
    type: "buttons",
    key: "style",
    options: ["Tucked In", "Untucked", "Both"]
  },
  {
    title: "YOUR PERFECT FIT STARTS HERE",
    question: "Which of these shapes is most like your body?",
    type: "image-select",
    key: "bodyShape",
    options: [
      { label: "Rectangle", icon: "▮" }, 
      { label: "Triangle", icon: "▼" }, 
      { label: "Inverted", icon: "▲" }
    ]
  },
  {
    title: "DEFINE YOUR SHOULDER",
    question: "Which option matches you best?",
    type: "image-select",
    key: "shoulder",
    options: [
      { label: "Straight", icon: "TT" }, 
      { label: "Average", icon: "n" }, 
      { label: "Sloping", icon: "A" }
    ]
  },
  {
    title: "COLLAR SIZE",
    question: "What collar size do you usually prefer?",
    type: "grid-buttons",
    key: "collarSize",
    options: ["36 cm", "37 cm", "38 cm", "39 cm", "40 cm", "41 cm", "42 cm", "43 cm", "44 cm"]
  },
  {
    title: "YOUR FIT, YOUR CALL",
    question: "How do you like your clothes to fit?",
    type: "image-select",
    key: "fitPreference",
    options: [
      { label: "Tight", icon: "Narrow" }, 
      { label: "Fitted", icon: "Fit" }, 
      { label: "Relaxed", icon: "Loose" }
    ]
  },
  {
    title: "WATCH WEARER?",
    question: "We'll adjust the cuff. Do you wear a watch?",
    type: "buttons",
    key: "watch",
    options: ["Yes, Left", "Yes, Right", "No, Thanks"]
  },
  {
    title: "CREATE A SIZE FOR YOUR SHIRT",
    question: "Use sliders to set your details.",
    type: "sliders",
    key: "measurements"
  },
  {
    title: "NAME YOUR SIZE",
    question: "Give this size profile a name for future orders.",
    type: "text-input",
    key: "sizeName"
  }
]

const openCustomize = (work) => {
  selectedItem.value = work
  currentStep.value = 0
  isModalOpen.value = true
}

const nextStep = () => {
  if (currentStep.value < wizardSteps.length - 1) {
    currentStep.value++
  } else {
    addToCart()
  }
}

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

// FUNGSI ADD TO CART YANG SUDAH DIUPDATE
const addToCart = () => {
  // Panggil fungsi dari store global untuk update angka di Navbar
  addToCartGlobal(selectedItem.value, customizationData)
  
  isModalOpen.value = false
  alert(`Berhasil! ${selectedItem.value.title} dengan ukuran "${customizationData.sizeName}" telah masuk keranjang.`)
}
</script>

<template>
  <div class="min-h-screen bg-[#F3E5D0] pt-40 pb-20 px-4 md:px-12 relative">
    
    <div class="text-center mb-12">
      <h1 class="text-5xl md:text-6xl font-oswald font-bold text-[#3E2723] uppercase tracking-wider mb-4">
        Custom Portfolio
      </h1>
      <div class="h-1 w-24 bg-[#3E2723] mx-auto rounded-full"></div>
      <p class="mt-4 text-stone-700 max-w-2xl mx-auto">
        Klik pada gambar untuk mulai menjahit pesanan kustom Anda.
      </p>
    </div>

    <div class="flex flex-wrap justify-center gap-3 mb-12">
      <button 
        v-for="cat in categories" 
        :key="cat.value"
        @click="currentFilter = cat.value"
        class="px-6 py-2 rounded-full text-sm font-bold uppercase transition-all duration-300 border border-[#3E2723]/20"
        :class="currentFilter === cat.value ? 'bg-[#3E2723] text-white' : 'bg-white text-[#3E2723]'"
      >
        {{ cat.label }}
      </button>
    </div>

    <div class="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div 
        v-for="work in filteredWorks" 
        :key="work.id"
        class="relative rounded-[2rem] overflow-hidden aspect-[3/4] cursor-pointer shadow-xl bg-stone-200"
        @click="openCustomize(work)"
      >
        <img :src="work.image" :alt="work.title" class="w-full h-full object-cover" />
        
        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

        <div class="absolute bottom-0 left-0 w-full p-8">
          <h3 class="text-white text-2xl font-oswald font-bold uppercase mb-1">{{ work.title }}</h3>
          <div class="flex items-center gap-2 text-amber-200 font-bold uppercase tracking-wider text-sm mb-3">
            <span>{{ work.subtitle }}</span>
            <span>•</span>
            <span>Rp {{ work.price.toLocaleString() }}</span>
          </div>
          <button class="w-full py-3 bg-white text-[#3E2723] font-bold rounded-full uppercase text-xs tracking-widest">
            Start Customizing
          </button>
        </div>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="isModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="isModalOpen = false"></div>

        <div class="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
          
          <div class="p-6 border-b border-stone-100 flex justify-between items-center">
            <span class="text-xs font-bold text-stone-400 uppercase tracking-widest">
              Step {{ currentStep + 1 }} / {{ wizardSteps.length }}
            </span>
            <button @click="isModalOpen = false" class="text-stone-400">
              <XIcon class="w-6 h-6" />
            </button>
          </div>

          <div class="w-full h-1 bg-stone-100">
            <div 
              class="h-full bg-[#3E2723] transition-all duration-500" 
              :style="{ width: ((currentStep + 1) / wizardSteps.length) * 100 + '%' }"
            ></div>
          </div>

          <div class="p-8 overflow-y-auto flex-1 text-center">
            
            <h2 class="text-2xl font-oswald font-bold text-[#3E2723] uppercase mb-2">
              {{ wizardSteps[currentStep].title }}
            </h2>
            <p class="text-stone-500 mb-8">{{ wizardSteps[currentStep].question }}</p>

            <div v-if="wizardSteps[currentStep].type === 'buttons'" class="flex flex-col gap-3">
              <button 
                v-for="opt in wizardSteps[currentStep].options" 
                :key="opt"
                @click="customizationData[wizardSteps[currentStep].key] = opt"
                class="py-4 border border-stone-300 rounded-lg text-stone-700 font-bold transition-all uppercase tracking-wider"
                :class="customizationData[wizardSteps[currentStep].key] === opt ? 'bg-[#3E2723] text-white border-[#3E2723]' : ''"
              >
                {{ opt }}
              </button>
            </div>

            <div v-if="wizardSteps[currentStep].type === 'image-select'" class="grid grid-cols-3 gap-4">
              <button 
                v-for="opt in wizardSteps[currentStep].options" 
                :key="opt.label"
                @click="customizationData[wizardSteps[currentStep].key] = opt.label"
                class="flex flex-col items-center gap-3 p-4 border rounded-xl transition-all"
                :class="customizationData[wizardSteps[currentStep].key] === opt.label ? 'border-[#3E2723] bg-stone-50' : 'border-stone-200'"
              >
                <div class="w-16 h-24 bg-stone-200 rounded-lg flex items-center justify-center text-2xl text-stone-400">
                  {{ opt.icon }}
                </div>
                <span class="text-xs font-bold uppercase text-stone-600">{{ opt.label }}</span>
              </button>
            </div>

            <div v-if="wizardSteps[currentStep].type === 'grid-buttons'" class="grid grid-cols-3 gap-3">
              <button 
                v-for="opt in wizardSteps[currentStep].options" 
                :key="opt"
                @click="customizationData[wizardSteps[currentStep].key] = opt"
                class="py-3 border border-stone-300 rounded-md text-sm font-bold transition-all"
                :class="customizationData[wizardSteps[currentStep].key] === opt ? 'bg-[#3E2723] text-white border-[#3E2723]' : ''"
              >
                {{ opt }}
              </button>
            </div>

            <div v-if="wizardSteps[currentStep].type === 'sliders'" class="space-y-8 px-4">
              <div>
                <div class="flex justify-between mb-2 text-sm font-bold text-[#3E2723]">
                  <span>Body Height</span>
                  <span>{{ customizationData.measurements.height }} cm</span>
                </div>
                <input type="range" min="150" max="200" v-model="customizationData.measurements.height" class="w-full accent-[#3E2723]" />
              </div>
              <div>
                <div class="flex justify-between mb-2 text-sm font-bold text-[#3E2723]">
                  <span>Weight</span>
                  <span>{{ customizationData.measurements.weight }} kg</span>
                </div>
                <input type="range" min="40" max="150" v-model="customizationData.measurements.weight" class="w-full accent-[#3E2723]" />
              </div>
              <div>
                <div class="flex justify-between mb-2 text-sm font-bold text-[#3E2723]">
                  <span>Age</span>
                  <span>{{ customizationData.measurements.age }} years</span>
                </div>
                <input type="range" min="18" max="80" v-model="customizationData.measurements.age" class="w-full accent-[#3E2723]" />
              </div>
            </div>

            <div v-if="wizardSteps[currentStep].type === 'text-input'">
              <input 
                v-model="customizationData.sizeName"
                type="text" 
                placeholder="Ex: My Wedding Shirt" 
                class="w-full border border-stone-300 rounded-lg px-4 py-3 text-center text-lg focus:outline-none focus:border-[#3E2723] focus:ring-1 focus:ring-[#3E2723]"
              />
              <p class="text-xs text-stone-400 mt-2">This name will appear on the care label.</p>
            </div>

          </div>

          <div class="p-6 border-t border-stone-100 flex gap-4">
            <button 
              v-if="currentStep > 0"
              @click="prevStep" 
              class="flex-1 py-3 border border-stone-300 rounded-full font-bold uppercase text-xs tracking-widest transition-colors"
            >
              Back
            </button>
            <button 
              @click="nextStep"
              class="flex-[2] py-3 bg-[#3E2723] text-white rounded-full font-bold uppercase text-xs tracking-widest transition-colors flex items-center justify-center gap-2"
            >
              <span v-if="currentStep < wizardSteps.length - 1">Continue</span>
              <span v-else>Add To Cart</span>
              <ShoppingBagIcon v-if="currentStep === wizardSteps.length - 1" class="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
.font-oswald { font-family: 'Oswald', sans-serif; }

.fade-enter-active,
.fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>