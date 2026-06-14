import { create } from 'zustand'

const useBillingStore = create((set, get) => ({
  cart: [],
  customer: '',
  customerAddress: '',
  customerGstin: '',
  customerEmail: '',
  transactionType: 'Sale',
  notes: '',
  discount: 0,
  discountType: '%',
  selectedTax: 'GST 18%',

  addItem(item) {
    set(state => {
      const existing = state.cart.find(i => i.id === item.id)
      if (existing) {
        return {
          cart: state.cart.map(i =>
            i.id === item.id
              ? { ...i, qty: i.qty + 1, amount: (i.qty + 1) * i.rate }
              : i
          )
        }
      }
      return { cart: [...state.cart, { ...item, qty: 1, amount: item.rate }] }
    })
  },

  updateQty(id, qty) {
    set(state => ({
      cart: state.cart.map(i =>
        i.id === id
          ? { ...i, qty: Math.max(1, qty), amount: Math.max(1, qty) * i.rate }
          : i
      )
    }))
  },

  removeItem(id) {
    set(state => ({ cart: state.cart.filter(i => i.id !== id) }))
  },

  clearCart() {
    set({
      cart: [],
      customer: '',
      customerAddress: '',
      customerGstin: '',
      customerEmail: '',
      notes: '',
      discount: 0,
      transactionType: 'Sale'
    })
  },

  setCustomer(val) { set({ customer: val }) },
  setCustomerAddress(val) { set({ customerAddress: val }) },
  setCustomerGstin(val) { set({ customerGstin: val }) },
  setCustomerEmail(val) { set({ customerEmail: val }) },
  setTransactionType(val) { set({ transactionType: val }) },
  setNotes(val) { set({ notes: val }) },
  setDiscount(val) { set({ discount: val }) },
  setDiscountType(val) { set({ discountType: val }) },
  setSelectedTax(val) { set({ selectedTax: val }) },

  getSubtotal() {
    return get().cart.reduce((sum, i) => sum + i.amount, 0)
  },

  getTaxAmount() {
    const { selectedTax, cart } = get()
    const taxRate = parseFloat(selectedTax.replace('GST ', '').replace('%', '')) || 0
    const subtotal = cart.reduce((sum, i) => sum + i.amount, 0)
    return subtotal * (taxRate / 100)
  },

  getDiscountAmount() {
    const { discount, discountType } = get()
    const subtotal = get().getSubtotal()
    if (discountType === '%') return subtotal * (discount / 100)
    return discount
  },

  getGrandTotal() {
    return get().getSubtotal() + get().getTaxAmount() - get().getDiscountAmount()
  }
}))

export default useBillingStore
