import { useState } from 'react'
import { login, setToken } from '../api.js'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await login(email.trim(), password)
      setToken(data.token)
      onLogin(data.user)
    } catch (err) {
      setError(err.message || 'Přihlášení selhalo. Zkus to znovu.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="logo login-logo">
          BUILDERS <span className="accent">DAY</span>
        </div>
        <p className="login-sub">Přihlas se a sleduj novinky ze světa AI</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="ty@buildersday.cz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              autoFocus
            />
          </div>

          <div className="field">
            <label htmlFor="password">Heslo</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <button
            className="btn btn-accent login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Přihlašuji…' : 'Přihlásit se'}
          </button>
        </form>

        <p className="login-hint">
          Demo účet: <code>demo@buildersday.cz</code> / <code>demo</code>
        </p>
      </div>
    </div>
  )
}
