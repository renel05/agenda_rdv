import { Link } from 'react-router-dom'
import SmartImg from '../components/SmartImg'

export default function About(){
  return (
    <section className="container">
      {/* En-tête */}
      <div className="card" style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:16, alignItems:'center'}}>
        <div>
          <h1 style={{marginTop:0}}>À propos d’Agenda<span className="brand">RDV</span></h1>
          <p className="muted">
            AgendaRDV est une application qui facilite la prise de rendez-vous entre les clients et les artisans
            de proximité (coiffure, barbe, soins capillaires…). Notre objectif : rendre la réservation
            <b> simple, rapide et fiable</b>, tout en offrant aux artisans un espace clair pour organiser leur activité.
          </p>
          <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:8}}>
            <Link to="/services" className="btn btn-primary">Découvrir les services</Link>
            <Link to="/register" className="btn btn-ghost">Créer un compte</Link>
          </div>
        </div>
        <SmartImg
          className="service-img"
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?crop=faces,center"
          alt="Artisan au travail"
          w={900} h={600}
        />
      </div>

      {/* Mission & pour qui */}
      <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:16, marginTop:16}}>
        <div className="card">
          <h2 style={{marginTop:0}}>Notre mission</h2>
          <p className="muted">
            Permettre à chacun de <b>réserver un service en 30 secondes</b>, avec des horaires clairs et des tarifs transparents.
            Côté artisans, offrir un outil de suivi des prestations et des rendez-vous pour mieux planifier la journée.
          </p>
        </div>
        <div className="card">
          <h2 style={{marginTop:0}}>Pour qui ?</h2>
          <ul className="muted" style={{margin:0, paddingLeft:18}}>
            <li><b>Clients</b> qui veulent gagner du temps et éviter les files d’attente ;</li>
            <li><b>Artisans</b> (salons, barbiers, coiffeurs) qui souhaitent centraliser leurs réservations ;</li>
            <li><b>Apprenants/évaluateurs</b> qui veulent un projet web complet, clair et présentable.</li>
          </ul>
        </div>
      </div>

      {/* Valeurs & engagements */}
      <div className="grid" style={{gridTemplateColumns:'1fr 1fr 1fr', gap:16, marginTop:16}}>
        <div className="card">
          <h3 style={{marginTop:0}}>Transparence</h3>
          <p className="muted">Des prestations décrites, des durées et des prix affichés, sans surprise.</p>
        </div>
        <div className="card">
          <h3 style={{marginTop:0}}>Simplicité</h3>
          <p className="muted">Parcours de réservation fluide : choisir → réserver → confirmer.</p>
        </div>
        <div className="card">
          <h3 style={{marginTop:0}}>Confiance</h3>
          <p className="muted">Comptes sécurisés, politique d’annulation claire, respect des données.</p>
        </div>
      </div>

      {/* Ce que l’app permet concrètement */}
      <div className="card" style={{marginTop:16}}>
        <h2 style={{marginTop:0}}>Ce que vous pouvez faire avec AgendaRDV</h2>
        <div className="grid grid-3" style={{marginTop:12}}>
          <div className="card">
            <h4 style={{marginTop:0}}>Réserver un créneau</h4>
            <p className="muted">Choisissez un service, une date et un horaire disponibles, puis validez.</p>
            <Link to="/services" className="btn btn-ghost">Voir les services</Link>
          </div>
          <div className="card">
            <h4 style={{marginTop:0}}>Gérer vos rendez-vous</h4>
            <p className="muted">Retrouvez vos réservations, modifiez ou annulez selon la politique de l’artisan.</p>
            <Link to="/login" className="btn btn-ghost">Se connecter</Link>
          </div>
          <div className="card">
            <h4 style={{marginTop:0}}>Espace Artisan</h4>
            <p className="muted">Créez/éditez vos prestations, suivez les demandes et confirmez les rendez-vous.</p>
            <Link to="/artisan" className="btn btn-ghost">Accéder à l’espace</Link>
          </div>
        </div>
      </div>

      {/* Qui sommes-nous / crédit pédagogique */}
      <div className="card" style={{marginTop:16}}>
        <h2 style={{marginTop:0}}>Qui sommes-nous ?</h2>
        <p className="muted">
          Ce projet a été réalisé par <b>ADATIN Renel</b> dans le cadre d’une formation avancée au développement web.
          L’application illustre un cas d’usage concret : la mise en relation entre clients et artisans locaux via une interface moderne et accessible.
        </p>
      </div>

      {/* Questions / contact rapide */}
      <div className="card" style={{marginTop:16, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap'}}>
        <div>
          <h3 style={{margin:'0 0 6px'}}>Une question ? Une suggestion ?</h3>
          <p className="muted" style={{margin:0}}>Nous répondons rapidement et améliorons continuellement l’expérience.</p>
        </div>
        <div style={{display:'flex', gap:8}}>
          <Link to="/#contact" className="btn btn-primary">Nous contacter</Link>
          <Link to="/services" className="btn btn-ghost">Explorer les prestations</Link>
        </div>
      </div>
    </section>
  )
}
