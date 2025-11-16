import React, { createContext, useContext, useState } from 'react'
const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'))
  const login = (data) => {
    setToken(data.token); setUser(data.user)
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
  }
  const logout = async () => {
    try { if (token) await fetch(import.meta.env.VITE_API_BASE_URL + '/logout', { method:'POST', headers:{Authorization: 'Bearer ' + token} }) } catch(e){}
    setToken(''); setUser(null); localStorage.removeItem('token'); localStorage.removeItem('user')
  }
  return <Ctx.Provider value={{ token, user, login, logout }}>{children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx)
