// frontend/src/utils/api.js
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export async function api(path, { method='GET', body, token } = {}) {
  const headers = { 'Content-Type':'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch (e) {
    throw new Error('Failed to fetch — API injoignable. Vérifie php artisan serve et VITE_API_BASE_URL.')
  }

  let data = {}
  try { data = await res.json() } catch(e) { /* ignore */ }

  if (!res.ok) {
    throw new Error(data?.message || `Erreur API (${res.status})`)
  }
  return data
}
