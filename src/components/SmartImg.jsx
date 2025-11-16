import { useState } from 'react'

export default function SmartImg({ src, alt, w = 900, h = 600, className }) {
  const [failed, setFailed] = useState(false)
  // On réduit la taille, on compresse (q=60) et on crop via Unsplash (quand possible)
  const optimized = src?.includes('unsplash.com')
    ? `${src}&w=${w}&h=${h}&fit=crop&q=60&auto=format`
    : src

  const url = failed
    ? `https://picsum.photos/seed/${encodeURIComponent(alt || 'fallback')}/${w}/${h}`
    : optimized

  return (
    <img
      className={className}
      src={url}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ background:'#f3f4f6' }}
    />
  )
}
