import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <section className="container">
      <div className="card">
        <h1>Page introuvable (404)</h1>
        <p className="muted">La page demandée n’existe pas.</p>
        <Link to="/" className="btn btn-primary">Retour à l’accueil</Link>
      </div>
    </section>
  )
}
