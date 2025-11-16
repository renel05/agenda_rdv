import { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../utils/api'
import { useAuth } from '../state/auth'
import SmartImg from '../components/SmartImg'
import { CATALOG_16 } from '../data/catalog'

function InfoRow({label, value}) {
  return (
    <div style={{display:'grid', gridTemplateColumns:'160px 1fr', gap:12}}>
      <div className="muted" style={{fontWeight:700}}>{label}</div>
      <div>{value}</div>
    </div>
  )
}

export default function ServiceDetail(){
  const { id } = useParams()
  const { token } = useAuth()

  const [service, setService] = useState(null)
  const [error, setError] = useState('')

  const [date, setDate] = useState('')
  const [slots, setSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [bookingMsg, setBookingMsg] = useState('')

  const [open, setOpen] = useState({ inclus:true, conditions:false, faq:false })

  useEffect(()=>{
    (async ()=>{
      // 1) on essaie l'API
      try {
        const res = await api(`/services/${id}`)
        setService(res.data); setError('')
        return
      } catch (e) {
        // 2) fallback local si 404/erreur
        const local = CATALOG_16.find(x => String(x.id) === String(id))
        if (local) {
          setService(local); setError('') // pas d'erreur, on s'affiche en local
          return
        }
        setError(e.message || 'Service introuvable')
      }
    })()
  },[id])

  const heroImg = useMemo(()=>{
    const title = (service?.title || 'service').toLowerCase()
    if (title.includes('barbe')) return 'https://images.unsplash.com/photo-1544717305-2782549b5136?crop=faces,center'
    if (title.includes('color')) return 'https://images.unsplash.com/photo-1508349937151-22b68b72d5d0?crop=entropy,center'
    if (title.includes('brush')) return 'https://images.unsplash.com/photo-1519741497674-611481863552?crop=entropy,center'
    if (title.includes('soin'))  return 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?crop=faces,center'
    return 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=faces,center'
  },[service])

  async function loadSlots(){
    if (!date) return
    setLoadingSlots(true); setBookingMsg('')
    try {
      const res = await api(`/availability?service_id=${id}&date=${date}`)
      setSlots(res.slots || [])
    } catch (e) {
      setSlots([])
      setBookingMsg('❌ Impossible de charger les créneaux : ' + e.message)
    } finally { setLoadingSlots(false) }
  }

  async function book(slot){
    if (!token) { setBookingMsg('Veuillez vous connecter avant de réserver.'); return; }
    setBookingMsg('Réservation en cours…')
    try {
      await api('/appointments', {
        method:'POST',
        token,
        body:{
          service_id: Number(id),
          start_datetime: slot.start,
          end_datetime: slot.end,
          notes: ''
        }
      })
      setBookingMsg('✅ Rendez-vous créé !')
    } catch (e) {
      setBookingMsg('❌ ' + e.message)
    }
  }

  if (error && !service) {
    return (
      <section className="container">
        <div className="card">❌ {error} — <Link to="/services">Retour aux services</Link></div>
      </section>
    )
  }

  if (!service) {
    return (
      <section className="container">
        <div className="card">Chargement…</div>
      </section>
    )
  }

  // Harmonise champs si service vient du catalogue local (noms légèrement différents)
  const duration = service.duration_minutes ?? service.duration ?? 30
  const price = service.price ?? 0
  const description = service.description || 'Prestation professionnelle réalisée par des artisans expérimentés.'

  return (
    <section className="container">
      <div className="muted" style={{marginBottom:8}}>
        <Link to="/" className="muted">Accueil</Link> &nbsp; / &nbsp;
        <Link to="/services" className="muted">Services</Link> &nbsp; / &nbsp;
        <span>{service.title}</span>
      </div>

      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:16}}>
        <SmartImg className="service-img" src={heroImg} alt={service.title} w={900} h={600} />
        <div className="card">
          <h1 style={{marginTop:0}}>{service.title}</h1>
          <p className="muted">{description}</p>
          <div style={{display:'flex', gap:12, margin:'10px 0'}}>
            <span className="badge">{duration} min</span>
            <strong style={{fontSize:20}}>{Number(price).toLocaleString('fr-FR')} CFA</strong>
          </div>
          <div style={{display:'grid', gap:8, marginTop:8}}>
            <InfoRow label="Catégorie" value={guessCategory(service.title)} />
            <InfoRow label="Réservation" value="Connexion requise pour confirmer" />
          </div>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h3>Réserver ce service</h3>
        <div style={{display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
          <button className="btn btn-primary" onClick={loadSlots} disabled={!date || loadingSlots}>
            {loadingSlots ? 'Chargement…' : 'Voir les créneaux'}
          </button>
          {bookingMsg && <span className="muted">{bookingMsg}</span>}
        </div>
        <div style={{display:'flex', flexWrap:'wrap', gap:8, marginTop:12}}>
          {slots.map((s,i)=>(
            <button key={i} className="btn btn-ghost" onClick={()=>book(s)}>
              {new Date(s.start).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
            </button>
          ))}
          {!loadingSlots && slots.length===0 && date && <div className="muted">Aucun créneau pour cette date.</div>}
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:16, marginTop:16}}>
        <Accordion title="Ce qui est inclus" defaultOpen>
          <ul className="muted">
            <li>Accueil et diagnostic rapide</li>
            <li>Réalisation du service avec matériel professionnel</li>
            <li>Conseils personnalisés après rendez-vous</li>
          </ul>
        </Accordion>

        <Accordion title="Conditions & politique">
          <ul className="muted">
            <li>Annulation sans frais jusqu’à 24h avant</li>
            <li>Retard &gt; 15 min : reprogrammation selon disponibilités</li>
            <li>Paiement sur place (espèces/mobile money)</li>
          </ul>
        </Accordion>

        <Accordion title="FAQ du service" full>
          <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:16}}>
            <div>
              <p><b>Combien de temps dure le service ?</b><br/><span className="muted">{duration} minutes.</span></p>
              <p><b>Dois-je venir en avance ?</b><br/><span className="muted">5 minutes avant suffisent.</span></p>
            </div>
            <div>
              <p><b>Quels produits sont utilisés ?</b><br/><span className="muted">Produits professionnels, adaptés à votre profil.</span></p>
              <p><b>Puis-je modifier l’horaire ?</b><br/><span className="muted">Oui, depuis votre espace client.</span></p>
            </div>
          </div>
        </Accordion>
      </div>
    </section>
  )
}

function Accordion({title, children, defaultOpen=false, full=false}){
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="card" style={full?{gridColumn:'1 / -1'}:null}>
      <button
        onClick={()=>setOpen(o=>!o)}
        aria-expanded={open}
        style={{display:'flex', width:'100%', justifyContent:'space-between', background:'transparent', border:'none', cursor:'pointer'}}
      >
        <h3 style={{margin:0}}>{title}</h3><span>{open?'−':'+'}</span>
      </button>
      {open && <div style={{marginTop:8}}>{children}</div>}
    </div>
  )
}

function guessCategory(title=''){
  const t = title.toLowerCase()
  if (t.includes('barbe')) return 'Barbe'
  if (t.includes('color')) return 'Coloration'
  if (t.includes('brush')) return 'Brushing'
  if (t.includes('soin'))  return 'Soin'
  return 'Coiffure'
}
