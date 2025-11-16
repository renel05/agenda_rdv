import SmartImg from '../components/SmartImg'
import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { api } from '../utils/api'

// icônes simples (emoji) pour rester sans dépendances
const Icon = ({label, children}) => (
  <div aria-label={label} title={label} style={{fontSize:24, lineHeight:1}}>{children}</div>
)

// 6 prestations à l’accueil (images cohérentes)
const featuredServices = [
  {
    id: 1,
    title: 'Coupe simple',
    duration: 30,
    price: 3000,
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?crop=faces,center'
  },
  {
    id: 2,
    title: 'Coiffure premium',
    duration: 60,
    price: 7000,
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?crop=faces,center'
  },
  {
    id: 3,
    title: 'Barbe & soins',
    duration: 30,
    price: 4000,
    img: 'https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?crop=faces,center'
  },
  {
    id: 4,
    title: 'Brushing & soins',
    duration: 45,
    price: 6000,
    // URL corrigée et stable
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?crop=entropy,center'
  },
  {
    id: 5,
    title: 'Soin capillaire intense',
    duration: 40,
    price: 5500,
    img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?crop=entropy,center'
  },
  {
    id: 6,
    title: 'Coloration classique',
    duration: 75,
    price: 12000,
    img: 'https://images.unsplash.com/photo-1508349937151-22b68b72d5d0?crop=entropy,center'
  }
]

// mini base de connaissances FAQ (mappage mots-clés → réponse)
const FAQ_KB = [
  { q: 'Faut-il un compte pour réserver ?', a: 'Oui. Créez un compte client pour valider la réservation et la retrouver ensuite.' , keys: ['compte','inscription','réserver']},
  { q: 'Puis-je annuler ou déplacer ?',     a: 'Oui, selon la politique de l’artisan. Gérez vos RDV depuis votre espace.',        keys: ['annuler','déplacer','modifier']},
  { q: 'Mes données sont-elles sécurisées ?',a: 'Oui. Authentification par token, mots de passe hachés côté serveur.',            keys: ['sécurité','données','mot de passe','token']},
  { q: 'Quels moyens de paiement ?',        a: 'Le paiement se fait généralement sur place. L’intégration en ligne est prévue ultérieurement.', keys: ['paiement','payer']},
]

export default function Home(){
  // FAQ interactive
  const [openIdx, setOpenIdx] = useState(null)
  const [ask, setAsk] = useState('')
  const smartAnswer = useMemo(() => {
    if (!ask.trim()) return ''
    const txt = ask.toLowerCase()
    const hit = FAQ_KB.find(({keys}) => keys.some(k => txt.includes(k)))
    return hit ? hit.a : "Merci pour votre question ! Un conseiller vous répondra sous peu. En attendant, consultez la FAQ ci-dessus."
  }, [ask])

  // Contact / Newsletter
  const [contact, setContact] = useState({name:'', email:'', message:''})
  const [contactMsg, setContactMsg] = useState('')
  const [newsEmail, setNewsEmail] = useState('')
  const [newsMsg, setNewsMsg] = useState('')

  async function submitContact(e){
    e.preventDefault()
    setContactMsg('Envoi en cours…')
    try {
      // essaie endpoint /contact (si tu crées l’API plus tard)
      await api('/contact', { method:'POST', body: contact })
      setContactMsg('✅ Message envoyé. Merci !')
      setContact({name:'', email:'', message:''})
    } catch {
      // fallback local
      const log = JSON.parse(localStorage.getItem('contact_msgs')||'[]')
      log.push({...contact, at:new Date().toISOString()})
      localStorage.setItem('contact_msgs', JSON.stringify(log))
      setContactMsg('✅ Message enregistré (mode démo).')
      setContact({name:'', email:'', message:''})
    }
  }

  async function submitNewsletter(e){
    e.preventDefault()
    setNewsMsg('Enregistrement…')
    try {
      await api('/newsletter', { method:'POST', body:{ email: newsEmail } })
      setNewsMsg('✅ Inscription confirmée.')
      setNewsEmail('')
    } catch {
      const list = JSON.parse(localStorage.getItem('newsletter')||'[]')
      if (!list.includes(newsEmail)) list.push(newsEmail)
      localStorage.setItem('newsletter', JSON.stringify(list))
      setNewsMsg('✅ Inscription enregistrée.')
      setNewsEmail('')
    }
  }

  return (
    <section className="container">
      {/* HERO */}
      <div className="hero">
        <div>
          <h1 style={{fontSize:36, lineHeight:1.15, margin:'8px 0'}}>
            Réservez vos <span className="brand">rendez-vous</span> chez des artisans de confiance
          </h1>
          <p className="muted" style={{fontSize:16}}>
            Agenda RDV simplifie la prise de rendez-vous pour les salons de coiffure, barbiers,
            ateliers et services de proximité. Choisissez un service, une date et c’est réservé !
          </p>
          <div style={{display:'flex', gap:12, marginTop:16}}>
            <Link to="/services" className="btn btn-primary">Voir les services</Link>
            <Link to="/login" className="btn btn-ghost">Se connecter</Link>
          </div>
          <div className="kpi">
            <span className="pill">⏱ Réservation rapide</span>
            <span className="pill">🔐 Connexion sécurisée</span>
            <span className="pill">⚙️ API Laravel</span>
          </div>
        </div>
        <img
          alt="Aperçu de l'application Agenda RDV"
          src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop"
        />
      </div>

      {/* POURQUOI (avec icônes) */}
      <h2 style={{marginTop:32}}>Pourquoi utiliser Agenda RDV ?</h2>
      <div className="grid grid-3" style={{marginTop:12}}>
        <div className="card" style={{display:'grid', gridTemplateColumns:'48px 1fr', gap:12, alignItems:'start'}}>
          <Icon label="Réservation"><span>📅</span></Icon>
          <div>
            <h3>Réservation instantanée</h3>
            <p className="muted">Trouvez le service, la date et le créneau qui vous conviennent. Confirmation en un clic.</p>
          </div>
        </div>
        <div className="card" style={{display:'grid', gridTemplateColumns:'48px 1fr', gap:12, alignItems:'start'}}>
          <Icon label="Qualité"><span>🏅</span></Icon>
          <div>
            <h3>Artisans vérifiés</h3>
            <p className="muted">Des professionnels triés avec des prestations claires et des prix affichés.</p>
          </div>
        </div>
        <div className="card" style={{display:'grid', gridTemplateColumns:'48px 1fr', gap:12, alignItems:'start'}}>
          <Icon label="Suivi"><span>📲</span></Icon>
          <div>
            <h3>Suivi simplifié</h3>
            <p className="muted">Vos rendez-vous sont visibles dans votre espace. Annulez ou replanifiez si besoin.</p>
          </div>
        </div>
      </div>

      {/* PRESTATIONS (6) */}
      <h2 style={{marginTop:32}}>Prestations populaires</h2>
      <div className="grid grid-3" style={{marginTop:12}}>
        {featuredServices.map(s => (
          <div key={s.id} className="card">
            <SmartImg
              className="service-img"
              src={s.img}
              alt={s.title}
              w={600}
              h={400}
            />
            <h3 style={{margin:'8px 0 0'}}>{s.title}</h3>
            <p className="muted">{s.title} par des artisans expérimentés, avec matériel professionnel.</p>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <span className="badge">{s.duration} min</span>
              <strong>{s.price.toLocaleString('fr-FR')} CFA</strong>
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        {/* Sur /services on affichera 10 cartes supplémentaires (total 16) */}
        <Link to="/services" className="btn btn-primary">Découvrir tous les autres services</Link>
      </div>

      {/* COMMENT ÇA MARCHE – premium + “voir plus” */}
      <h2 style={{marginTop:32}}>Comment ça marche ?</h2>
      <div className="grid grid-3" style={{marginTop:12}}>
        <div className="card">
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <span className="badge">Étape 1</span><h3 style={{margin:0}}>Choisir</h3>
          </div>
          <p className="muted">Parcourez les services, lisez la description et le tarif. Des visuels clairs vous aident à décider.</p>
          <Link to="/services" className="btn btn-ghost">Voir plus</Link>
        </div>
        <div className="card">
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <span className="badge">Étape 2</span><h3 style={{margin:0}}>Réserver</h3>
          </div>
          <p className="muted">Choisissez une date et un créneau disponible. Vos préférences sont prises en compte.</p>
          <Link to="/services/1" className="btn btn-ghost">Voir plus</Link>
        </div>
        <div className="card">
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <span className="badge">Étape 3</span><h3 style={{margin:0}}>Confirmer</h3>
          </div>
          <p className="muted">Connectez-vous et validez la réservation. Recevez une confirmation instantanée.</p>
          <Link to="/login" className="btn btn-ghost">Voir plus</Link>
        </div>
      </div>

      {/* FAQ interactive (accordéon + question libre) */}
      <h2 style={{marginTop:32}}>FAQ</h2>
      <div className="card">
        {FAQ_KB.map((item, idx) => (
          <div key={idx} style={{borderBottom: idx<FAQ_KB.length-1 ? '1px solid #e5e7eb':'none', padding:'10px 0'}}>
            <button
              onClick={()=>setOpenIdx(openIdx===idx?null:idx)}
              style={{display:'flex',width:'100%',justifyContent:'space-between',alignItems:'center',background:'transparent',border:'none',padding:0,cursor:'pointer',fontWeight:700}}
              aria-expanded={openIdx===idx}
            >
              {item.q} <span>{openIdx===idx?'−':'+'}</span>
            </button>
            {openIdx===idx && <p className="muted" style={{marginTop:6}}>{item.a}</p>}
          </div>
        ))}

        <form onSubmit={(e)=>{e.preventDefault()}} style={{display:'grid', gap:8, marginTop:12}}>
          <label htmlFor="ask" style={{fontWeight:700}}>Vous avez une question ?</label>
          <input id="ask" placeholder="Tapez votre question ici…" value={ask} onChange={(e)=>setAsk(e.target.value)} />
          {ask && <div className="card" style={{background:'#f8fafc'}}>{smartAnswer}</div>}
        </form>
      </div>

      {/* PRÊT À RÉSERVER (sans afficher les comptes seed) */}
      <div className="card" style={{marginTop:24, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12}}>
        <div>
          <h3 style={{margin:'0 0 6px'}}>Prêt à réserver ?</h3>
          <p className="muted" style={{margin:0}}>Créez votre compte en 1 minute et réservez votre premier créneau.</p>
        </div>
        <div style={{display:'flex', gap:8}}>
          <Link to="/register" className="btn btn-primary">Créer un compte</Link>
          <Link to="/login" className="btn btn-ghost">Se connecter</Link>
        </div>
      </div>

      {/* CONTACT + NEWSLETTER */}
      <h2 style={{marginTop:32}}>Contactez-nous</h2>
      <div className="grid" style={{gridTemplateColumns:'1.2fr 1fr', gap:16}}>
        <form className="card" onSubmit={submitContact} style={{display:'grid', gap:10}}>
          <h3 style={{margin:0}}>Envoyer un message</h3>
          <input placeholder="Nom" value={contact.name} onChange={e=>setContact(c=>({...c, name:e.target.value}))}/>
          <input placeholder="Email" value={contact.email} onChange={e=>setContact(c=>({...c, email:e.target.value}))}/>
          <textarea placeholder="Votre message" rows={4} value={contact.message} onChange={e=>setContact(c=>({...c, message:e.target.value}))}/>
          <button className="btn btn-primary" type="submit">Envoyer</button>
          {contactMsg && <div className="muted">{contactMsg}</div>}
        </form>

        <form className="card" onSubmit={submitNewsletter} style={{display:'grid', gap:10}}>
          <h3 style={{margin:0}}>S’abonner à la newsletter</h3>
          <input placeholder="Votre email" value={newsEmail} onChange={e=>setNewsEmail(e.target.value)} />
          <button className="btn btn-ghost" type="submit">S’abonner</button>
          {newsMsg && <div className="muted">{newsMsg}</div>}
        </form>
      </div>
    </section>
  )
}
