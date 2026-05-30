import { useState, useEffect, useCallback } from 'react'
import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx'
import { getToken, clearToken, getMe } from './api.js'

function App() {
  // 'loading' | 'login' | 'dashboard'
  const [status, setStatus] = useState('loading')
  const [user, setUser] = useState(null)

  const handleLogout = useCallback(() => {
    clearToken()
    setUser(null)
    setStatus('login')
  }, [])

  // Při startu: pokud máme token, ověříme ho přes /api/me.
  useEffect(() => {
    if (!getToken()) {
      setStatus('login')
      return
    }

    let cancelled = false
    getMe()
      .then((me) => {
        if (cancelled) return
        setUser(me)
        setStatus('dashboard')
      })
      .catch(() => {
        if (cancelled) return
        clearToken()
        setStatus('login')
      })

    return () => {
      cancelled = true
    }
  }, [])

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser)
    setStatus('dashboard')
  }

  if (status === 'loading') {
    return <div className="app-loading">Načítání…</div>
  }

  if (status === 'dashboard') {
    return <Dashboard user={user} onLogout={handleLogout} />
  }

  return <Login onLogin={handleLogin} />
}

export default App
