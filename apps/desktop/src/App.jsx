import { useState } from 'react'
import Dashboard from './Dashboard'
import Auth from './Auth'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (!isAuthenticated) {
    return <Auth onLogin={() => setIsAuthenticated(true)} />
  }

  return <Dashboard />
}