import { reactive, computed } from 'vue'

// State (Data Penyimpanan)
export const cartState = reactive({
    items: []
})

// Getters (Untuk menghitung jumlah barang)
export const cartCount = computed(() => cartState.items.length)

// Actions (Fungsi untuk menambah barang)
export const addToCartGlobal = (product, details) => {
    cartState.items.push({
        ...product,
        customDetails: {...details }
    })
}