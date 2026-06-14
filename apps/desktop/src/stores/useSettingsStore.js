import { create } from 'zustand'
import { listenObject, updateData } from '@easybill/firebase'

const STORE_PATH = 'settings'

const useSettingsStore = create((set, get) => ({
  storeName: 'EasyBill',
  storeAddress: '',
  storePhone: '',
  storeEmail: '',
  gstin: '',
  currency: '₹',
  loading: true,

  init() {
    const unsub = listenObject(STORE_PATH, (data) => {
      if (data) {
        set({ ...data, loading: false })
      } else {
        set({ loading: false })
      }
    })
    set({ _unsubSettings: unsub })
  },

  cleanup() {
    const { _unsubSettings } = get()
    if (_unsubSettings) _unsubSettings()
  },

  async updateSettings(updates) {
    await updateData(STORE_PATH, updates)
    set(updates)
  }
}))

export default useSettingsStore
