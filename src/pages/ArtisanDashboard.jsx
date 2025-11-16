import { useEffect, useState } from 'react'
import { useAuth } from '../state/auth'
import { api } from '../utils/api'

function Kpi({label, value}) {
  return (
    <div className="card" style={{textAlign:'center'}}>
      <div style={{fontSize:28, fontWeight:800}}>{value}</div>
      <div className="muted">{label}</div>
    </div>
  )
}

export default function ArtisanDashboard(){
  const { token, user } = useAuth()
  const [services,setServices]=useState([])
  const [apps,setApps]=useState([])
  const [date,setDate]=useState('')
  const [status,setStatus]=useState('')
  const [msg,setMsg]=useState('')
  const [form, setForm] = useState({title:'', duration_minutes:30, price:3000, description:''})
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)

  async function loadAll(){
    setMsg('')
    try{
      const meServices = await api('/me/services', {token})
      setServices(meServices.data || [])
    }catch(e){ setMsg('❌ ' + e.message) }

    try{
      let url='/appointments?'
      if(date) url+=`date=${date}&`
      if(status) url+=`status=${status}&`
      const res=await api(url,{token})
      setApps(res.data||[])
    }catch(e){ setMsg(m=>m ? m + ' | RDV: '+e.message : '❌ RDV: '+e.message) }
  }

  useEffect(()=>{ loadAll() },[])          // initial
  useEffect(()=>{ loadAll() },[date,status]) // filtres

  async function createService(e){
    e.preventDefault()
    setSaving(true)
    try{
      // multipart/form-data
      const BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'
      const fd = new FormData()
      fd.append('title', form.title)
      fd.append('duration_minutes', form.duration_minutes)
      fd.append('price', form.price)
      fd.append('description', form.description)
      if (file) fd.append('image', file)

      const res = await fetch(`${BASE}/me/services`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Erreur création service')
      setServices(s=>[data.data, ...s])
      setForm({title:'', duration_minutes:30, price:3000, description:''})
      setFile(null)
    }catch(e){ setMsg('❌ ' + e.message) } finally { setSaving(false) }
  }

  async function confirm(id){
    try{
      await api(`/appointments/${id}/confirm`, {method:'POST', token})
      setApps(a=>a.map(x=>x.id===id ? {...x, status:'confirmed'} : x))
    }catch(e){ setMsg('❌ ' + e.message) }
  }
  async function cancel(id){
    try{
      await api(`/appointments/${id}/cancel`, {method:'POST', token})
      setApps(a=>a.map(x=>x.id===id ? {...x, status:'canceled'} : x))
    }catch(e){ setMsg('❌ ' + e.message) }
  }

  return (
    <section className="container">
      <div style={{display:'flex', alignItems:'center', gap:8}}>
        <h1 style={{marginRight:'auto'}}>Espace artisan</h1>
        <div className="muted">Connecté : <b>{user?.name}</b></div>
      </div>

      {msg && <div className="card" style={{background:'#fff7ed', borderColor:'#fed7aa', marginTop:8}}>{msg}</div>}

      {/* KPIs */}
      <div className="grid grid-3" style={{marginTop:12}}>
        <Kpi label="Mes services" value={services.length}/>
        <Kpi label="RDV (tous)" value={apps.length}/>
        <Kpi label="Confirmés" value={apps.filter(a=>a.status==='confirmed').length}/>
      </div>

      {/* Création service */}
      <div className="card" style={{marginTop:16}}>
        <h3 style={{marginTop:0}}>Créer un service</h3>
        <form onSubmit={createService} style={{display:'grid', gap:10}}>
          <input placeholder="Titre" value={form.title} onChange={e=>setForm(f=>({...f, title:e.target.value}))}/>
          <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
            <input type="number" min="5" placeholder="Durée (min)" value={form.duration_minutes} onChange={e=>setForm(f=>({...f, duration_minutes:e.target.value}))}/>
            <input type="number" min="0" placeholder="Prix (CFA)" value={form.price} onChange={e=>setForm(f=>({...f, price:e.target.value}))}/>
          </div>
          <textarea rows="3" placeholder="Description" value={form.description} onChange={e=>setForm(f=>({...f, description:e.target.value}))}/>
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} />
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button>
        </form>
      </div>

      {/* Liste services */}
      <div className="card" style={{marginTop:16}}>
        <h3 style={{marginTop:0}}>Mes services</h3>
        <table className="table">
          <thead><tr><th>Titre</th><th>Durée</th><th>Prix</th><th>Actif</th></tr></thead>
          <tbody>
          {services.length===0 && <tr><td colSpan="4" className="muted">Aucun service.</td></tr>}
          {services.map(s=>(
            <tr key={s.id}>
              <td>{s.title}</td>
              <td>{s.duration_minutes} min</td>
              <td>{Number(s.price).toLocaleString('fr-FR')} CFA</td>
              <td>{s.is_active ? 'Oui' : 'Non'}</td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>

      {/* RDV */}
      <div className="card" style={{marginTop:16}}>
        <div style={{display:'flex', alignItems:'center', gap:8}}>
          <h3 style={{marginRight:'auto'}}>Rendez-vous</h3>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
          <select value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">Tous</option>
            <option value="pending">En attente</option>
            <option value="confirmed">Confirmés</option>
            <option value="canceled">Annulés</option>
          </select>
        </div>
        <table className="table" style={{marginTop:10}}>
          <thead><tr><th>Service</th><th>Client</th><th>Début</th><th>Fin</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
          {apps.length===0 && <tr><td colSpan="6" className="muted">Aucun rendez-vous.</td></tr>}
          {apps.map(a=>(
            <tr key={a.id}>
              <td>{a.service?.title}</td>
              <td>{a.client?.name}</td>
              <td>{new Date(a.start_datetime).toLocaleString()}</td>
              <td>{new Date(a.end_datetime).toLocaleString()}</td>
              <td><span className="badge">{a.status}</span></td>
              <td style={{display:'flex', gap:8}}>
                <button className="btn btn-primary" onClick={()=>confirm(a.id)} disabled={a.status==='confirmed'}>Confirmer</button>
                <button className="btn btn-ghost" onClick={()=>cancel(a.id)} disabled={a.status==='canceled'}>Annuler</button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
