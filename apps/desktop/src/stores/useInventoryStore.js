import { create } from 'zustand'
import { listenCollection, pushDataWithId, updateData, removeData } from '@easybill/firebase'

const STORE_PATH = 'inventory'

const useInventoryStore = create((set, get) => ({
  items: [],
  loading: true,

  init() {
    const unsub = listenCollection(STORE_PATH, (items) => {
      set({ items, loading: false })
    })
    set({ _unsubInventory: unsub })
  },

  cleanup() {
    const { _unsubInventory } = get()
    if (_unsubInventory) _unsubInventory()
  },

  async addProduct(product) {
    const id = `PRD-${Date.now()}`
    const item = {
      ...product,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    await pushDataWithId(STORE_PATH, id, item)
    return item
  },

  async updateProduct(id, updates) {
    await updateData(`${STORE_PATH}/${id}`, { ...updates, updatedAt: new Date().toISOString() })
  },

  async deleteProduct(id) {
    await removeData(`${STORE_PATH}/${id}`)
  },

  async updateStock(id, qtyChange) {
    const { items } = get()
    const item = items.find(i => i.id === id)
    if (!item) return
    const newStock = Math.max(0, (item.stock || 0) + qtyChange)
    await updateData(`${STORE_PATH}/${id}`, {
      stock: newStock,
      status: newStock === 0 ? 'Out of Stock' : newStock <= (item.lowStockThreshold || 10) ? 'Low Stock' : 'In Stock',
      updatedAt: new Date().toISOString()
    })
  }
}))

export default useInventoryStore
