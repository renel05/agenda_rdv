export default function Logo({ size=28 }) {
  return (
    <div style={{display:'flex',alignItems:'center',gap:8}}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Logo Agenda RDV" role="img">
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0" stopColor="#ea580c"/><stop offset="1" stopColor="#f97316"/>
          </linearGradient>
        </defs>
        <rect x="6" y="10" width="52" height="44" rx="10" fill="url(#g)"/>
        <rect x="12" y="16" width="40" height="32" rx="6" fill="#fff" opacity="0.95"/>
        <circle cx="20" cy="24" r="3" fill="#ea580c"/>
        <circle cx="32" cy="24" r="3" fill="#ea580c"/>
        <circle cx="44" cy="24" r="3" fill="#ea580c"/>
        <rect x="18" y="32" width="28" height="10" rx="5" fill="#111827"/>
        <path d="M42 40 l6 6 l8 -10" stroke="#10b981" strokeWidth="4" fill="none" strokeLinecap="round"/>
      </svg>
      <span style={{fontWeight:800, letterSpacing:.3}}>Agenda<span style={{color:'#ea580c'}}>RDV</span></span>
    </div>
  )
}
