import { useState, useEffect } from 'react'
import Dashboard from './pages/Dashboard/Dashboard'
import Auth from './pages/Auth/Auth'
import LoadingScreen from './pages/Auth/LoadingScreen'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Simulate initial loading sequence for 3.5 seconds
    const timer = setTimeout(() => setIsLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />
  }

  if (!isAuthenticated) {
    return <Auth onLogin={() => setIsAuthenticated(true)} />
  }

  return <Dashboard />
}