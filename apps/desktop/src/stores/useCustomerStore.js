import { create } from 'zustand'
import { listenCollection, pushDataWithId, updateData, removeData } from '@easybill/firebase'

const CUSTOMER_PATH = 'customers'
const SUPPLIER_PATH = 'suppliers'

const useCustomerStore = create((set, get) => ({
  customers: [],
  suppliers: [],
  loading: true,

  init() {
    const unsubC = listenCollection(CUSTOMER_PATH, (customers) => {
      set(state => ({ customers, loading: state.suppliers.length > 0 ? false : state.loading }))
    })
    const unsubS = listenCollection(SUPPLIER_PATH, (suppliers) => {
      set(state => ({ suppliers, loading: state.customers.length > 0 ? false : state.loading }))
    })
    set({ _unsubCustomers: unsubC, _unsubSuppliers: unsubS })
  },

  cleanup() {
    const { _unsubCustomers, _unsubSuppliers } = get()
    if (_unsubCustomers) _unsubCustomers()
    if (_unsubSuppliers) _unsubSuppliers()
  },

  async addCustomer(customer) {
    const id = `CUS-${Date.now()}`
    const item = { ...customer, id, createdAt: new Date().toISOString() }
    await pushDataWithId(CUSTOMER_PATH, id, item)
    return item
  },

  async updateCustomer(id, updates) {
    await updateData(`${CUSTOMER_PATH}/${id}`, updates)
  },

  async deleteCustomer(id) {
    await removeData(`${CUSTOMER_PATH}/${id}`)
  },

  async addSupplier(supplier) {
    const id = `SUP-${Date.now()}`
    const item = { ...supplier, id, createdAt: new Date().toISOString() }
    await pushDataWithId(SUPPLIER_PATH, id, item)
    return item
  },

  async updateSupplier(id, updates) {
    await updateData(`${SUPPLIER_PATH}/${id}`, updates)
  },

  async deleteSupplier(id) {
    await removeData(`${SUPPLIER_PATH}/${id}`)
  }
}))

export default useCustomerStore
