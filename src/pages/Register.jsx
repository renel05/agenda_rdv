// frontend/src/pages/Register.jsx
import { useState } from 'react'
import { api } from '../utils/api'
import { useAuth } from '../state/auth'
import { useNavigate, Link } from 'react-router-dom'

export default function Register(){
  const [form,setForm]=useState({name:'',email:'',password:'',role:'client'})
  const [error,setError]=useState('')
  const { login } = useAuth()
  const nav = useNavigate()

  function set(k,v){ setForm(f=>({...f,[k]:v})) }

  async function submit(e){
    e.preventDefault()
    setError('')
    try{
      const data = await api('/register',{method:'POST',body:form})
      login(data)
      if (data?.user?.role === 'artisan' || data?.user?.role === 'admin') nav('/artisan')
      else nav('/dashboard')
    }catch(e){ setError(e.message) }
  }

  return (
    <section className="container">
      <div className="card" style={{maxWidth:480, margin:'0 auto'}}>
        <h1>Créer un compte</h1>
        {error && <div className="card" style={{background:'#fee2e2', borderColor:'#fecaca'}}>❌ {error}</div>}
        <form onSubmit={submit} style={{display:'grid', gap:10}}>
          <input placeholder="Nom complet" value={form.name} onChange={e=>set('name',e.target.value)} />
          <input placeholder="Email" value={form.email} onChange={e=>set('email',e.target.value)} />
          <input placeholder="Mot de passe" type="password" value={form.password} onChange={e=>set('password',e.target.value)} />
          <select value={form.role} onChange={e=>set('role',e.target.value)}>
            <option value="client">Client</option>
            <option value="artisan">Artisan</option>
          </select>
          <button className="btn btn-primary" type="submit">Créer le compte</button>
        </form>
        <p className="muted" style={{marginTop:8}}>
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </section>
  )
}
