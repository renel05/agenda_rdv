// frontend/src/App.jsx
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './state/auth'

import Logo from './components/Logo'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'           // si tu as une page dashboard client
import ArtisanDashboard from './pages/ArtisanDashboard'
import About from './pages/About'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

// Protège toute page nécessitant un token
function Protected({ children }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  return children
}

// Protège l'espace artisan (token + rôle artisan/admin)
function ProtectedArtisan({ children }) {
  const { token, user } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  if (!user || (user.role !== 'artisan' && user.role !== 'admin')) {
    return <Navigate to="/" replace />
  }
  return children
}

// Zone droite du header : liens selon l'état d'authentification
function HeaderAuthLinks() {
  const { token, user, logout } = useAuth()
  if (!token) {
    return (
      <>
        <Link to="/login">Connexion</Link>
        <Link to="/register">Inscription</Link>
      </>
    )
  }
  return (
    <>
      <span className="muted">Bonjour, <b>{user?.name || 'Utilisateur'}</b></span>
      <button
        className="btn btn-ghost"
        onClick={logout}
        style={{border:'1px solid #e5e7eb'}}
      >
        Déconnexion
      </button>
    </>
  )
}

export default function App(){
  return (
    <AuthProvider>
      <header style={{background:'#f8fafc'}}>
        <div style={{maxWidth:1100, margin:'0 auto', padding:16, display:'flex', gap:16, alignItems:'center'}}>
          <Link to="/" style={{textDecoration:'none', color:'inherit'}}><Logo/></Link>

          {/* Nav gauche */}
          <Link to="/">Accueil</Link>
          <Link to="/services">Services</Link>
          <Link to="/artisan">Espace artisan</Link>

          {/* Nav droite */}
          <div style={{marginLeft:'auto', display:'flex', gap:12}}>
            <Link to="/about">À propos</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/legal">Mentions légales</Link>
            <span style={{opacity:.4}}>|</span>
            <HeaderAuthLinks />
          </div>
        </div>
      </header>

      <main>
        <div style={{maxWidth:1100, margin:'0 auto', padding:16}}>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/services" element={<Services/>} />
            <Route path="/services/:id" element={<ServiceDetail/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />

            {/* Dashboard “client” (si tu l’utilises) */}
            <Route path="/dashboard" element={
              <Protected>
                <Dashboard/>
              </Protected>
            } />

            {/* Espace Artisan protégé par rôle */}
            <Route path="/artisan" element={
              <ProtectedArtisan>
                <ArtisanDashboard/>
              </ProtectedArtisan>
            } />

            <Route path="/about" element={<About/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/legal" element={<Legal/>} />

            <Route path="*" element={<NotFound/>} />
          </Routes>
        </div>
      </main>

      <footer style={{background:'#f8fafc'}}>
        <div style={{maxWidth:1100, margin:'0 auto', padding:16, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <small>© {new Date().getFullYear()} Agenda RDV</small>
          <div style={{display:'flex', gap:12}}>
            <Link to="/about">À propos</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/legal">Mentions légales</Link>
          </div>
        </div>
      </footer>
    </AuthProvider>
  )
}
