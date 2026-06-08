import { useState, useEffect } from 'react'
import Dashboard from './Dashboard'
import Auth from './Auth'
import LoadingScreen from './LoadingScreen'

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