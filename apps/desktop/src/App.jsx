import { useEffect } from 'react'
import Dashboard from './pages/Dashboard/Dashboard'
import useInventoryStore from './stores/useInventoryStore'
import useCustomerStore from './stores/useCustomerStore'
import useInvoiceStore from './stores/useInvoiceStore'
import useSettingsStore from './stores/useSettingsStore'

export default function App() {
  const initInventory = useInventoryStore(s => s.init)
  const cleanupInventory = useInventoryStore(s => s.cleanup)
  const initCustomers = useCustomerStore(s => s.init)
  const cleanupCustomers = useCustomerStore(s => s.cleanup)
  const initInvoices = useInvoiceStore(s => s.init)
  const cleanupInvoices = useInvoiceStore(s => s.cleanup)
  const initSettings = useSettingsStore(s => s.init)
  const cleanupSettings = useSettingsStore(s => s.cleanup)

  useEffect(() => {
    initInventory()
    initCustomers()
    initInvoices()
    initSettings()
    return () => {
      cleanupInventory()
      cleanupCustomers()
      cleanupInvoices()
      cleanupSettings()
    }
  }, [])

  return <Dashboard />
}
