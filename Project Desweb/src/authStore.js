import { reactive, computed } from 'vue'

// 1. STATE: Cek apakah ada data 'user' tersimpan di LocalStorage browser
const storedUser = localStorage.getItem('user_alhidayah')

export const authState = reactive({
    user: storedUser ? JSON.parse(storedUser) : null, // Jika ada, ambil datanya
    isAuthenticated: !!storedUser // True jika user ada
})

// 2. ACTION: Fungsi Login
export const loginUser = (username) => {
    const userData = { name: username, role: 'user' }

    // Simpan ke State (Memori)
    authState.user = userData
    authState.isAuthenticated = true

    // Simpan ke Browser (Agar tidak hilang saat refresh)
    localStorage.setItem('user_alhidayah', JSON.stringify(userData))
}

// 3. ACTION: Fungsi Logout
export const logoutUser = () => {
    // Hapus dari State
    authState.user = null
    authState.isAuthenticated = false

    // Hapus dari Browser
    localStorage.removeItem('user_alhidayah')
}