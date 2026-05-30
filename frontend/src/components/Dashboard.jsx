import { useState, useEffect } from 'react'
import NewsCard from './NewsCard.jsx'
import { getNews, ApiError } from '../api.js'

export default function Dashboard({ user, onLogout }) {
  const [news, setNews] = useState([])
  const [state, setState] = useState('loading') // 'loading' | 'ready' | 'error'

  useEffect(() => {
    let cancelled = false
    getNews()
      .then((data) => {
        if (cancelled) return
        setNews(data.news || [])
        setState('ready')
      })
      .catch((err) => {
        if (cancelled) return
        // Při 401 odhlásíme uživatele.
        if (err instanceof ApiError && err.status === 401) {
          onLogout()
          return
        }
        setState('error')
      })

    return () => {
      cancelled = true
    }
  }, [onLogout])

  return (
    <div>
      <header className="topbar">
        <div className="logo topbar-logo">
          BUILDERS <span className="accent">DAY</span>
        </div>
        <div className="topbar-right">
          {user && (
            <div className="topbar-user">
              <span className="name">{user.name}</span>
              <span className="email">{user.email}</span>
            </div>
          )}
          <button className="btn btn-ghost" onClick={onLogout}>
            Odhlásit
          </button>
        </div>
      </header>

      <main className="container">
        <div className="section-head">
          <h1 className="section-title">AI novinky ze světa AI</h1>
          <p className="section-sub">
            Nejnovější dění v oblasti umělé inteligence
          </p>
        </div>

        {state === 'loading' && (
          <div className="feed-state">Načítám novinky…</div>
        )}

        {state === 'error' && (
          <div className="feed-state error">
            Novinky se nepodařilo načíst. Zkus to prosím později.
          </div>
        )}

        {state === 'ready' && news.length === 0 && (
          <div className="feed-state">Zatím tu nejsou žádné novinky.</div>
        )}

        {state === 'ready' && news.length > 0 && (
          <div className="news-grid">
            {news.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
