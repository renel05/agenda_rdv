// frontend/src/pages/Legal.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Section({ title, children, defaultOpen=false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="card">
      <button
        onClick={()=>setOpen(o=>!o)}
        aria-expanded={open}
        style={{display:'flex', width:'100%', justifyContent:'space-between', background:'transparent', border:'none', cursor:'pointer'}}
      >
        <h3 style={{margin:0}}>{title}</h3>
        <span>{open ? '−' : '+'}</span>
      </button>
      {open && <div style={{marginTop:8}}>{children}</div>}
    </div>
  )
}

export default function Legal(){
  const year = new Date().getFullYear()
  return (
    <section className="container">
      <div className="card" style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:16, alignItems:'start'}}>
        <div>
          <h1 style={{marginTop:0}}>Mentions légales</h1>
          <p className="muted">
            Les informations ci-dessous présentent l’éditeur du site, l’hébergeur et les règles d’utilisation.
            En cas de question, <Link to="/contact">contactez-nous</Link>.
          </p>
        </div>
        <div className="card" style={{background:'#f8fafc'}}>
          <h4 style={{margin:'0 0 6px'}}>Coordonnées</h4>
          <div style={{display:'grid', gap:6}}>
            <Row k="Responsable">ADATIN Renel</Row>
            <Row k="Email"><a href="mailto:reneladatin@gmail.com">reneladatin@gmail.com</a></Row>
            <Row k="Téléphone"><a href="tel:0167141946">01 67 14 19 46</a></Row>
            <Row k="Site">AgendaRDV</Row>
            <Row k="Année">{year}</Row>
          </div>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:16, marginTop:16}}>
        <Section title="Éditeur du site" defaultOpen>
          <p className="muted" style={{margin:0}}>
            Le site <b>AgendaRDV</b> est édité par <b>ADATIN Renel</b> (responsable de publication).  
            Contact : <a href="mailto:reneladatin@gmail.com">reneladatin@gmail.com</a> – <a href="tel:0167141946">01 67 14 19 46</a>.
          </p>
        </Section>

        <Section title="Hébergeur">
          <p className="muted" style={{margin:0}}>
            Hébergement de démonstration (environnement local de développement).  
            Pour un déploiement public, préciser : raison sociale, adresse et contacts de l’hébergeur choisi.
          </p>
        </Section>

        <Section title="Propriété intellectuelle">
          <ul className="muted" style={{margin:0, paddingLeft:18}}>
            <li>Les contenus (textes, visuels, interface) sont destinés à l’usage du projet AgendaRDV.</li>
            <li>Toute réutilisation externe doit faire l’objet d’une autorisation préalable.</li>
            <li>Les images d’illustration peuvent provenir de banques d’images libres (ex. Unsplash).</li>
          </ul>
        </Section>

        <Section title="Données personnelles">
          <ul className="muted" style={{margin:0, paddingLeft:18}}>
            <li>Les informations saisies (ex. formulaire de contact) sont utilisées uniquement pour répondre à votre demande.</li>
            <li>Vous pouvez exercer vos droits d’accès, rectification et suppression en nous écrivant à <a href="mailto:reneladatin@gmail.com">reneladatin@gmail.com</a>.</li>
            <li>Les comptes sont protégés (mots de passe hachés côté serveur). Ne partagez pas vos identifiants.</li>
          </ul>
        </Section>

        <Section title="Cookies & mesures d’audience">
          <p className="muted" style={{margin:0}}>
            Dans cette version de démonstration, aucun cookie de suivi n’est déposé à des fins publicitaires.
            Si des outils d’audience sont ajoutés, une bannière d’information/consentement sera proposée.
          </p>
        </Section>

        <Section title="Responsabilité & liens externes">
          <p className="muted" style={{margin:0}}>
            Les liens sortants sont fournis pour information. Nous ne contrôlons pas leur contenu.  
            En cas de lien brisé ou de contenu inapproprié, merci de <Link to="/contact">nous signaler</Link>.
          </p>
        </Section>
      </div>

      <div className="card" style={{marginTop:16, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap'}}>
        <div>
          <h3 style={{margin:'0 0 6px'}}>Besoin d’une précision ?</h3>
          <p className="muted" style={{margin:0}}>Nous répondons rapidement à toute demande relative aux mentions légales.</p>
        </div>
        <div style={{display:'flex', gap:8}}>
          <Link to="/contact" className="btn btn-primary">Contacter l’éditeur</Link>
          <Link to="/about" className="btn btn-ghost">À propos</Link>
        </div>
      </div>
    </section>
  )
}

function Row({k, children}) {
  return (
    <div style={{display:'grid', gridTemplateColumns:'120px 1fr', gap:8}}>
      <div className="muted" style={{fontSize:12, textTransform:'uppercase', letterSpacing:.3}}>{k}</div>
      <div style={{fontWeight:600}}>{children}</div>
    </div>
  )
}
