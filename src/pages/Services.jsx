import { CATALOG_16 } from '../data/catalog'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../utils/api'
import SmartImg from '../components/SmartImg'

export default function Services() {
  const [items, setItems] = useState([])           // liste finale affichée
  const [error, setError] = useState('')
  const [cat, setCat] = useState('')               // filtre catégorie
  const [dur, setDur] = useState('')               // filtre durée: '', '<=30', '31-60', '>=61'
  const [sort, setSort] = useState('')             // tri prix: '', 'asc', 'desc'
  const [q, setQ] = useState('')                   // recherche texte

  useEffect(() => {
    (async () => {
      try {
        const res = await api('/services?active=1')

        // Normalisation des données venant de l’API
        let list = (res.data || []).map((s, i) => {
          const apiImg = s.image_full_url || s.image_url || s.img

          return {
            id: s.id ?? i + 1,
            title: s.title,
            // on accepte duration_minutes ou duration, sinon 30 par défaut
            duration: s.duration_minutes ?? s.duration ?? 30,
            price: s.price,
            category: s.category ?? guessCategory(s.title),
            img: apiImg && String(apiImg).trim() !== ''
              ? apiImg
              : pickImageFor(s.title),
          }
        })

        // Si l’API renvoie moins de 16, on complète avec le catalogue jusqu’à 16
        if (list.length < 16) {
          const missing = CATALOG_16.filter(x =>
            !list.some(y => normalize(y.title) === normalize(x.title))
          )

          const extra = missing.map((s, i) => ({
            id: s.id ?? `extra-${i}`,
            title: s.title,
            duration: s.duration ?? s.duration_minutes ?? 30,
            price: s.price,
            category: s.category ?? guessCategory(s.title),
            img: s.img || pickImageFor(s.title),
          }))

          list = [...list, ...extra].slice(0, 16)
        }

        setItems(list)
      } catch (e) {
        // Fallback direct sur le catalogue 16 mais normalisé
        setError(e.message || 'Erreur lors du chargement des services.')

        const fallback = CATALOG_16.map((s, i) => ({
          id: s.id ?? i + 1,
          title: s.title,
          duration: s.duration ?? s.duration_minutes ?? 30,
          price: s.price,
          category: s.category ?? guessCategory(s.title),
          img: s.img || pickImageFor(s.title),
        }))

        setItems(fallback)
      }
    })()
  }, [])

  const filtered = useMemo(() => {
    let arr = [...items]

    if (q.trim()) {
      const t = q.toLowerCase()
      arr = arr.filter(s =>
        s.title.toLowerCase().includes(t) ||
        s.category.toLowerCase().includes(t)
      )
    }

    if (cat) arr = arr.filter(s => s.category === cat)

    if (dur === '<=30') arr = arr.filter(s => s.duration <= 30)
    if (dur === '31-60') arr = arr.filter(s => s.duration >= 31 && s.duration <= 60)
    if (dur === '>=61') arr = arr.filter(s => s.duration >= 61)

    if (sort === 'asc')  arr.sort((a, b) => a.price - b.price)
    if (sort === 'desc') arr.sort((a, b) => b.price - a.price)

    return arr
  }, [items, cat, dur, sort, q])

  return (
    <section className="container">
      <h1>Nos services</h1>
      <p className="muted">
        Découvrez <b>16 prestations</b> avec durées et tarifs transparents. Filtrez selon vos besoins.
      </p>

    

      {/* Filtres */}
      <div className="card" style={{ display: 'grid', gap: 10, marginTop: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            placeholder="Rechercher (ex: coupe, barbe, coloration)…"
            value={q}
            onChange={e => setQ(e.target.value)}
            style={{ flex: '1 1 260px' }}
          />
          <select value={cat} onChange={e => setCat(e.target.value)}>
            <option value="">Toutes catégories</option>
            <option value="coiffure">Coiffure</option>
            <option value="barbe">Barbe</option>
            <option value="soin">Soin</option>
            <option value="brushing">Brushing</option>
            <option value="coloration">Coloration</option>
          </select>
          <select value={dur} onChange={e => setDur(e.target.value)}>
            <option value="">Durée</option>
            <option value="<=30">≤ 30 min</option>
            <option value="31-60">31–60 min</option>
            <option value=">=61">≥ 61 min</option>
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">Tri prix</option>
            <option value="asc">Moins cher → Plus cher</option>
            <option value="desc">Plus cher → Moins cher</option>
          </select>
        </div>
        <small className="muted">
          Astuce : tapez “barbe” ou “coloration” pour filtrer rapidement.
        </small>
      </div>

      {/* Grille services */}
      <div className="grid grid-3" style={{ marginTop: 12 }}>
        {filtered.map(s => (
          <div key={s.id} className="card">
            <SmartImg
              className="service-img"
              src={s.img}
              alt={s.title}
              w={600}
              h={400}
            />
            <h3 style={{ margin: '8px 0 0' }}>{s.title}</h3>
            <p className="muted">{descFor(s)}</p>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span className="badge">
                {s.duration} min
              </span>
              <strong>{Number(s.price).toLocaleString('fr-FR')} CFA</strong>
            </div>
            <div style={{ marginTop: 10 }}>
              <Link to={`/services/${s.id}`} className="btn btn-primary">
                Voir les créneaux
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Comptage */}
      <div style={{ marginTop: 12 }} className="muted">
        {filtered.length} service(s) affiché(s).
      </div>
    </section>
  )
}

/* ---------- Helpers ---------- */
function normalize(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
}

function guessCategory(title = '') {
  const t = normalize(title)
  if (t.includes('barbe')) return 'barbe'
  if (t.includes('color')) return 'coloration'
  if (t.includes('brush')) return 'brushing'
  if (t.includes('soin')) return 'soin'
  return 'coiffure'
}

// Ici on met des URLs très simples qui marchent toujours
function pickImageFor(title = '') {
  const t = normalize(title)

  if (t.includes('barbe')) {
    return 'https://via.placeholder.com/600x400?text=Barbe'
  }
  if (t.includes('color')) {
    return 'https://via.placeholder.com/600x400?text=Coloration'
  }
  if (t.includes('brush')) {
    return 'https://via.placeholder.com/600x400?text=Brushing'
  }
  if (t.includes('soin')) {
    return 'https://via.placeholder.com/600x400?text=Soin'
  }
  return 'https://via.placeholder.com/600x400?text=Coiffure'
}

function descFor(s) {
  const map = {
    barbe: 'Taille, tracés et soins pour une barbe nette.',
    coiffure: 'Coupe et coiffage réalisés avec soin.',
    soin: 'Traitements ciblés pour des cheveux en pleine santé.',
    brushing: 'Mise en forme avec brillance et tenue.',
    coloration: 'Teintes et retouches professionnelles.',
  }
  return (
    map[s.category] ||
    'Prestation professionnelle réalisée par des artisans expérimentés.'
  )
}
