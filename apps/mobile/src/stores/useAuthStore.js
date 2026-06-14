import { create } from 'zustand'
import { onAuthChange, loginUser, signupUser, logoutUser } from '@easybill/firebase'

const useAuthStore = create((set, get) => ({
  user: null,
  loading: true,
  error: null,

  init() {
    const unsub = onAuthChange((user) => {
      set({ user, loading: false })
    })
    set({ _unsubAuth: unsub })
  },

  cleanup() {
    const { _unsubAuth } = get()
    if (_unsubAuth) _unsubAuth()
  },

  async login(email, password) {
    set({ error: null })
    try {
      await loginUser(email, password)
    } catch (e) {
      set({ error: e.message })
    }
  },

  async signup(email, password) {
    set({ error: null })
    try {
      await signupUser(email, password)
    } catch (e) {
      set({ error: e.message })
    }
  },

  async logout() {
    await logoutUser()
  },

  clearError() {
    set({ error: null })
  }
}))

export default useAuthStore
