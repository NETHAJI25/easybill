import { create } from 'zustand'
import { onAuthChange, login as fbLogin, signup as fbSignup, logout as fbLogout } from '@easybill/firebase'

const useAuthStore = create((set, get) => ({
  user: null,
  loading: true,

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
    const user = await fbLogin(email, password)
    set({ user })
    return user
  },

  async signup(email, password) {
    const user = await fbSignup(email, password)
    set({ user })
    return user
  },

  async logout() {
    await fbLogout()
    set({ user: null })
  }
}))

export default useAuthStore
