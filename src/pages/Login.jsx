// frontend/src/pages/Login.jsx
import { useState } from 'react'
import { api } from '../utils/api'
import { useAuth } from '../state/auth'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState('')
  const { login } = useAuth()
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    setError('')
    try{
      const data = await api('/login',{method:'POST',body:{email,password}})
      login(data)
      if (data?.user?.role === 'artisan' || data?.user?.role === 'admin') nav('/artisan')
      else nav('/dashboard')
    }catch(e){ setError(e.message) }
  }

  return (
    <section className="container">
      <div className="card" style={{maxWidth:420, margin:'0 auto'}}>
        <h1>Connexion</h1>
        {error && <div className="card" style={{background:'#fee2e2', borderColor:'#fecaca'}}>❌ {error}</div>}
        <form onSubmit={submit} style={{display:'grid', gap:10}}>
          <input placeholder="Email (ou 'admin')" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Mot de passe (ou 'admin')" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary" type="submit">Se connecter</button>
        </form>
        <p className="muted" style={{marginTop:8}}>
          Pas de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </div>
    </section>
  )
}
