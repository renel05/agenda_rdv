// frontend/src/pages/Contact.jsx
import { useState } from 'react'
import { api } from '../utils/api'

export default function Contact(){
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState({ type:'', text:'' })

  function update(k, v){ setForm(f=>({ ...f, [k]: v })) }

  async function submit(e){
    e.preventDefault()
    setFeedback({type:'', text:''})
    if (!form.name || !form.email || !form.message){
      setFeedback({type:'error', text:'Veuillez remplir au minimum Nom, Email et Message.'})
      return
    }
    setSending(true)
    try {
      await api('/contact', {
        method:'POST',
        body: { name: form.name, email: form.email, message: formatMessage(form) }
      })
      setFeedback({type:'success', text:'✅ Message envoyé, merci !'})
      setForm({ name:'', email:'', subject:'', message:'' })
    } catch (err) {
      // Fallback démo : sauvegarde locale si l’API n’est pas dispo
      const log = JSON.parse(localStorage.getItem('contact_msgs') || '[]')
      log.push({ ...form, at: new Date().toISOString() })
      localStorage.setItem('contact_msgs', JSON.stringify(log))
      setFeedback({type:'success', text:'✅ Message enregistré (mode démo).'})
      setForm({ name:'', email:'', subject:'', message:'' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="container" id="contact">
      <div className="card" style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:16}}>
        {/* FORMULAIRE */}
        <div>
          <h1 style={{marginTop:0}}>Contactez-nous</h1>
          <p className="muted">Une question, une suggestion ou un besoin particulier ? Écrivez-nous.</p>

          {feedback.text && (
            <div className="card" style={{
              background: feedback.type==='success' ? '#ecfdf5' : '#fef2f2',
              borderColor: feedback.type==='success' ? '#a7f3d0' : '#fecaca',
              marginBottom: 10
            }}>
              {feedback.text}
            </div>
          )}

          <form onSubmit={submit} style={{display:'grid', gap:10}}>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
              <input
                placeholder="Nom complet *"
                value={form.name}
                onChange={e=>update('name', e.target.value)}
              />
              <input
                placeholder="Email *"
                type="email"
                value={form.email}
                onChange={e=>update('email', e.target.value)}
              />
            </div>
            <input
              placeholder="Sujet (optionnel)"
              value={form.subject}
              onChange={e=>update('subject', e.target.value)}
            />
            <textarea
              placeholder="Votre message *"
              rows={6}
              value={form.message}
              onChange={e=>update('message', e.target.value)}
            />
            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? 'Envoi en cours…' : 'Envoyer le message'}
            </button>
            <small className="muted">* champs obligatoires</small>
          </form>
        </div>

        {/* COORDONNÉES */}
        <aside className="card" style={{height:'fit-content'}}>
          <h3 style={{marginTop:0}}>Nos coordonnées</h3>
          <div style={{display:'grid', gap:8}}>
            <Info label="Email">
              <a href="mailto:reneladatin@gmail.com">reneladatin@gmail.com</a>
            </Info>
            <Info label="Téléphone">
              <a href="tel:0167141946">01 67 14 19 46</a>
            </Info>
            <Info label="Horaires">
              Lun–Sam : 09h–18h<br/>Dimanche : fermé
            </Info>
          </div>

          <div className="card" style={{marginTop:12, background:'#f8fafc'}}>
            <h4 style={{margin:'0 0 6px'}}>Newsletter</h4>
            <NewsletterSmall />
          </div>

          <small className="muted" style={{display:'block', marginTop:10}}>
            Nous répondons rapidement. Merci de préciser votre besoin pour une prise en charge optimale.
          </small>
        </aside>
      </div>
    </section>
  )
}

/* ------- Petits composants ------- */
function Info({label, children}){
  return (
    <div>
      <div style={{fontSize:12, letterSpacing:.3, color:'#6b7280', textTransform:'uppercase'}}>{label}</div>
      <div style={{fontWeight:600}}>{children}</div>
    </div>
  )
}

function NewsletterSmall(){
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)

  async function subscribe(e){
    e.preventDefault()
    if (!email) return
    setSending(true); setMsg('')
    try{
      await api('/newsletter', { method:'POST', body:{ email } })
      setMsg('✅ Inscription confirmée.')
      setEmail('')
    }catch(e){
      const list = JSON.parse(localStorage.getItem('newsletter') || '[]')
      if (!list.includes(email)) list.push(email)
      localStorage.setItem('newsletter', JSON.stringify(list))
      setMsg('✅ Inscription enregistrée (mode démo).')
      setEmail('')
    } finally { setSending(false) }
  }

  return (
    <form onSubmit={subscribe} style={{display:'grid', gap:8}}>
      <input
        placeholder="Votre email"
        value={email}
        onChange={e=>setEmail(e.target.value)}
      />
      <button className="btn btn-ghost" type="submit" disabled={sending}>
        {sending ? 'Enregistrement…' : 'S’abonner'}
      </button>
      {msg && <small className="muted">{msg}</small>}
    </form>
  )
}

/* ------- Utils ------- */
function formatMessage({name, email, subject, message}){
  let s = `[Contact AgendaRDV]\n`
  s += `Nom: ${name}\n`
  s += `Email: ${email}\n`
  if (subject) s += `Sujet: ${subject}\n`
  s += `Message:\n${message}\n`
  return s
}
