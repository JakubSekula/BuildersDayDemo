// Lehký API klient pro Builders Day Prague demo.
// Vše jde přes proxy /api -> http://localhost:3001 (viz vite.config.js).

const TOKEN_KEY = 'bdp_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

// Vlastní chybová třída, abychom poznali 401 (neautorizováno).
export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    // tělo nemusí být JSON
  }

  if (!res.ok) {
    const message =
      (data && data.error) || `Chyba serveru (${res.status})`
    throw new ApiError(message, res.status)
  }

  return data
}

// POST /api/login -> { token, user: { name, email } }
export function login(email, password) {
  return request('/login', { method: 'POST', body: { email, password } })
}

// GET /api/me -> { name, email }
export function getMe() {
  return request('/me', { auth: true })
}

// GET /api/news -> { news: [...] }
export function getNews() {
  return request('/news', { auth: true })
}
