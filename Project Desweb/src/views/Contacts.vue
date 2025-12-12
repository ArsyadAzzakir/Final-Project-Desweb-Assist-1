<script setup>
import { MapPinIcon, PhoneIcon, MailIcon, SendIcon } from 'lucide-vue-next'

const handleSubmit = () => {
  alert('Pesan terkirim! (Demo)')
}
</script>

<template>
  <div class="w-full min-h-screen pt-40 pb-20 px-4 md:px-12 bg-[#F3E5D0]">
    
    <div class="max-w-[1200px] mx-auto">
      
      <div class="text-center mb-16 animate-fade-in-up">
        <h1 class="text-5xl md:text-6xl font-oswald font-bold text-[#3E2723] uppercase tracking-wider mb-4">
          Contact Us
        </h1>
        <div class="h-1 w-24 bg-[#3E2723] mx-auto rounded-full"></div>
        <p class="mt-4 text-stone-700 max-w-xl mx-auto">
          Kami siap mendengar kebutuhan jahit Anda. Silakan isi formulir atau kunjungi butik kami.
        </p>
      </div>

      <div class="flex flex-col md:flex-row rounded-[3rem] overflow-hidden shadow-2xl bg-white animate-fade-in-up delay-200">
        
        <div class="w-full md:w-5/12 bg-[#3E2723] text-white p-10 md:p-14 flex flex-col justify-between relative overflow-hidden group">
          <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-700"></div>
          
          <div class="relative z-10 space-y-10">
            <div>
              <h3 class="text-2xl font-oswald font-bold uppercase tracking-wide mb-6 border-b border-white/20 pb-4">
                Get In Touch
              </h3>
              <div class="space-y-6">
                <div class="flex gap-4">
                  <MapPinIcon class="w-6 h-6 text-amber-200 shrink-0" />
                  <div>
                    <h4 class="font-bold text-amber-200 text-sm uppercase">Visit Us</h4>
                    <p class="text-stone-300 text-sm">Jln. Siaga Alas No. 12, Balikpapan.</p>
                  </div>
                </div>
                <div class="flex gap-4">
                  <PhoneIcon class="w-6 h-6 text-amber-200 shrink-0" />
                  <div>
                    <h4 class="font-bold text-amber-200 text-sm uppercase">Call Us</h4>
                    <p class="text-stone-300 text-sm">+62 856 5077 250</p>
                  </div>
                </div>
                <div class="flex gap-4">
                  <MailIcon class="w-6 h-6 text-amber-200 shrink-0" />
                  <div>
                    <h4 class="font-bold text-amber-200 text-sm uppercase">Email Us</h4>
                    <p class="text-stone-300 text-sm">alhidayah@gmail   .com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="relative z-10 mt-12">
            <p class="text-xs text-stone-400 uppercase tracking-widest">Alhidayah Collection © 2025</p>
          </div>
        </div>

        <div class="w-full md:w-7/12 bg-white p-10 md:p-14">
          <h3 class="text-2xl font-oswald font-bold text-[#3E2723] uppercase mb-8">
            Send Message
          </h3>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="group">
                <label class="text-xs font-bold text-stone-500 uppercase mb-2 block">Name *</label>
                <input type="text" class="w-full border-b-2 border-stone-200 py-2 text-[#3E2723] focus:outline-none focus:border-[#3E2723] bg-transparent" placeholder="Your Name" />
              </div>
              <div class="group">
                <label class="text-xs font-bold text-stone-500 uppercase mb-2 block">Phone</label>
                <input type="text" class="w-full border-b-2 border-stone-200 py-2 text-[#3E2723] focus:outline-none focus:border-[#3E2723] bg-transparent" placeholder="Your Number" />
              </div>
            </div>
            <div class="group">
              <label class="text-xs font-bold text-stone-500 uppercase mb-2 block">Message *</label>
              <textarea rows="3" class="w-full border-b-2 border-stone-200 py-2 text-[#3E2723] focus:outline-none focus:border-[#3E2723] bg-transparent resize-none" placeholder="How can we help you?"></textarea>
            </div>
            <div class="pt-4">
              <button class="flex items-center gap-2 bg-[#3E2723] text-white px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-black transition-all shadow-lg">
                <span>Send Now</span>
                <SendIcon class="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.font-oswald { font-family: 'Oswald', sans-serif; }
.animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; opacity: 0; }
.delay-200 { animation-delay: 0.2s; }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
</style>