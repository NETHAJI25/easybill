import { create } from 'zustand'
import { listenCollection, pushDataWithId, updateData } from '@easybill/firebase'

const STORE_PATH = 'invoices'

const useInvoiceStore = create((set, get) => ({
  invoices: [],
  loading: true,
  lastInvoiceNo: 1080,

  init() {
    const unsub = listenCollection(STORE_PATH, (invoices) => {
      const maxNo = invoices.reduce((max, inv) => {
        const num = parseInt(inv.invoiceNo?.replace('INV-', '') || '0', 10)
        return num > max ? num : max
      }, 1080)
      set({ invoices, loading: false, lastInvoiceNo: maxNo })
    })
    set({ _unsubInvoices: unsub })
  },

  cleanup() {
    const { _unsubInvoices } = get()
    if (_unsubInvoices) _unsubInvoices()
  },

  getNextInvoiceNo() {
    const { lastInvoiceNo } = get()
    const next = lastInvoiceNo + 1
    set({ lastInvoiceNo: next })
    return `INV-${next}`
  },

  async saveInvoice(invoice) {
    const invoiceNo = invoice.invoiceNo || this.getNextInvoiceNo()
    const item = {
      ...invoice,
      invoiceNo,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    await pushDataWithId(STORE_PATH, invoiceNo, item)
    return item
  },

  async updateInvoice(invoiceNo, updates) {
    await updateData(`${STORE_PATH}/${invoiceNo}`, { ...updates, updatedAt: new Date().toISOString() })
  }
}))

export default useInvoiceStore
