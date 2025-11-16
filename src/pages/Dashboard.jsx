import { useEffect, useState } from 'react'
import { useAuth } from '../state/auth'
import { api } from '../utils/api'

export default function Dashboard(){
  const { token, user, logout } = useAuth()
  const [apps,setApps]=useState([])
  const [date,setDate]=useState('')
  const [status,setStatus]=useState('')
  const [msg,setMsg]=useState('')

  async function load(){
    setMsg('')
    try{
      let url='/appointments?'
      if(date) url+=`date=${date}&`
      if(status) url+=`status=${status}&`
      const res=await api(url,{token})
      setApps(res.data||[])
    }catch(e){ setMsg('❌ '+e.message) }
  }
  useEffect(()=>{ load() },[date,status])

  return (
    <section className="container">
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <h1 style={{marginRight:'auto'}}>Bonjour {user?.name}</h1>
        <button className="btn btn-ghost" onClick={logout}>Déconnexion</button>
      </div>

      <div className="card" style={{marginTop:12}}>
        <div style={{display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
          <select value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">Tous</option>
            <option value="pending">En attente</option>
            <option value="confirmed">Confirmés</option>
            <option value="canceled">Annulés</option>
          </select>
          <button className="btn btn-primary" onClick={load}>Rafraîchir</button>
        </div>

        {msg && <div className="card" style={{marginTop:10}}>{msg}</div>}

        <table className="table" style={{marginTop:10}}>
          <thead><tr><th>Service</th><th>Client</th><th>Début</th><th>Fin</th><th>Statut</th></tr></thead>
          <tbody>
            {apps.length===0 && <tr><td colSpan="5"><span className="muted">Aucun rendez-vous pour ces filtres.</span></td></tr>}
            {apps.map(a=>(
              <tr key={a.id}>
                <td>{a.service?.title}</td>
                <td>{a.client?.name}</td>
                <td>{new Date(a.start_datetime).toLocaleString()}</td>
                <td>{new Date(a.end_datetime).toLocaleString()}</td>
                <td><span className="badge">{a.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
