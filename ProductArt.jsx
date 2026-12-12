import { useId } from 'react'
import { METALS } from '../data/products.js'

/**
 * Original vector illustrations for each accessory type.
 * Every product is drawn from its own metal + stone colours, so no image files are needed.
 */
export default function ProductArt({ product, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const metal = METALS[product.metal]
  const m = `url(#m${uid})`
  const s = `url(#s${uid})`
  const dark = isDark(product.bg)

  return (
    <svg className={`art ${className}`} viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={product.name}>
      <defs>
        <linearGradient id={`m${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={metal.shine} />
          <stop offset="0.45" stopColor={metal.color} />
          <stop offset="1" stopColor={shade(metal.color, -28)} />
        </linearGradient>
        <radialGradient id={`s${uid}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={shade(product.stone, 45)} />
          <stop offset="0.55" stopColor={product.stone} />
          <stop offset="1" stopColor={shade(product.stone, -35)} />
        </radialGradient>
        <radialGradient id={`g${uid}`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor={dark ? '#ffffff' : '#ffffff'} stopOpacity={dark ? 0.12 : 0.7} />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="-100" y="-100" width="400" height="400" fill={product.bg} />
      <circle cx="100" cy="96" r="82" fill={`url(#g${uid})`} />
      <ellipse cx="100" cy="172" rx="52" ry="6" fill="#000" opacity={dark ? 0.35 : 0.08} />
      {SHAPES[product.category]?.({ m, s, metal, product })}
    </svg>
  )
}

const SHAPES = {
  ring: ({ m, s }) => (
    <g>
      <ellipse cx="100" cy="118" rx="44" ry="42" fill="none" stroke={m} strokeWidth="11" />
      <ellipse cx="100" cy="118" rx="44" ry="42" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="40 240" />
      <path d="M86 82 L92 70 L108 70 L114 82 Z" fill={m} />
      <polygon points="80,66 100,40 120,66 100,84" fill={s} stroke={m} strokeWidth="2.5" />
      <polygon points="100,40 106,62 100,84 94,62" fill="#fff" opacity=".22" />
      <circle cx="93" cy="55" r="3" fill="#fff" opacity=".8" />
    </g>
  ),
  necklace: ({ m, s }) => (
    <g>
      <path d="M38 30 Q46 112 100 120 Q154 112 162 30" fill="none" stroke={m} strokeWidth="3.2" strokeDasharray="5 2.5" strokeLinecap="round" />
      <circle cx="100" cy="124" r="5" fill="none" stroke={m} strokeWidth="2.5" />
      <path d="M100 128 C80 132 78 162 100 170 C122 162 120 132 100 128 Z" fill={s} stroke={m} strokeWidth="3" />
      <ellipse cx="93" cy="145" rx="4" ry="7" fill="#fff" opacity=".55" />
    </g>
  ),
  earrings: ({ m, s }) => (
    <g>
      {[68, 132].map((x, i) => (
        <g key={x} transform={`rotate(${i ? 5 : -5} ${x} 40)`}>
          <path d={`M${x} 52 C${x} 28 ${x + 18} 28 ${x + 16} 46`} fill="none" stroke={m} strokeWidth="3" strokeLinecap="round" />
          <circle cx={x} cy="56" r="5" fill={m} />
          <line x1={x} y1="60" x2={x} y2="82" stroke={m} strokeWidth="2.5" />
          <path d={`M${x} 82 C${x - 22} 112 ${x - 20} 150 ${x} 152 C${x + 20} 150 ${x + 22} 112 ${x} 82 Z`} fill={s} stroke={m} strokeWidth="3.5" />
          <ellipse cx={x - 7} cy="122" rx="3.5" ry="9" fill="#fff" opacity=".45" />
        </g>
      ))}
    </g>
  ),
  bracelet: ({ m, s, product }) => (
    <g>
      <ellipse cx="100" cy="112" rx="64" ry="30" fill="none" stroke={m} strokeWidth="13" />
      <ellipse cx="100" cy="106" rx="64" ry="30" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="2" strokeDasharray="60 400" strokeDashoffset="-20" />
      {product.stoneName === 'No Stone'
        ? [0.12, 0.3, 0.5, 0.7, 0.88].map((t) => {
            const a = t * Math.PI
            const x = 100 + 64 * Math.cos(a), y = 112 + 30 * Math.sin(a)
            return <ellipse key={t} cx={x} cy={y} rx="10" ry="7" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />
          })
        : (
          <g>
            <line x1="100" y1="142" x2="100" y2="152" stroke={m} strokeWidth="2.5" />
            <circle cx="100" cy="160" r="9" fill={s} stroke={m} strokeWidth="2.5" />
          </g>
        )}
    </g>
  ),
  watch: ({ m, s, product }) => {
    const strap = isDark(product.bg) ? '#1A1A26' : '#4A3426'
    return (
      <g>
        <rect x="80" y="14" width="40" height="60" rx="8" fill={strap} />
        <rect x="80" y="126" width="40" height="60" rx="8" fill={strap} />
        {[150, 162, 174].map((y) => <circle key={y} cx="100" cy={y} r="2.2" fill="#000" opacity=".35" />)}
        <rect x="150" y="94" width="10" height="12" rx="3" fill={m} />
        <circle cx="100" cy="100" r="50" fill={m} />
        <circle cx="100" cy="100" r="42" fill={s} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6
          const r1 = i % 3 === 0 ? 31 : 34
          return (
            <line key={i} x1={100 + Math.sin(a) * r1} y1={100 - Math.cos(a) * r1} x2={100 + Math.sin(a) * 38} y2={100 - Math.cos(a) * 38}
              stroke={isDark(product.stone) ? '#E8E8EE' : '#3B2E22'} strokeWidth={i % 3 === 0 ? 2.5 : 1.2} />
          )
        })}
        <line x1="100" y1="100" x2="100" y2="72" stroke={m} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="100" y1="100" x2="122" y2="110" stroke={m} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="100" cy="100" r="3.5" fill={m} />
        <path d="M70 76 A42 42 0 0 1 118 64" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="5" strokeLinecap="round" />
      </g>
    )
  },
  sunglasses: ({ m, s, product }) => {
    const round = product.id === 'LN-304'
    const lens = (cx) => round
      ? <circle cx={cx} cy="104" r="30" fill={s} fillOpacity=".92" stroke={m} strokeWidth="6" />
      : <path d={`M${cx - 32} 86 Q${cx} 78 ${cx + 32} 86 Q${cx + 34} 128 ${cx} 132 Q${cx - 34} 128 ${cx - 32} 86 Z`} fill={s} fillOpacity=".92" stroke={m} strokeWidth="4" />
    return (
      <g>
        <path d="M20 92 L8 78" stroke={m} strokeWidth="4" strokeLinecap="round" />
        <path d="M180 92 L192 78" stroke={m} strokeWidth="4" strokeLinecap="round" />
        {lens(62)}
        {lens(138)}
        <path d="M92 92 Q100 82 108 92" fill="none" stroke={m} strokeWidth="4" />
        {!round && <line x1="40" y1="84" x2="160" y2="84" stroke={m} strokeWidth="3" />}
        <path d="M44 96 L58 90" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
        <path d="M120 96 L134 90" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      </g>
    )
  },
  bag: ({ m, s }) => (
    <g>
      <path d="M68 74 C68 30 132 30 132 74" fill="none" stroke={m} strokeWidth="6" strokeLinecap="round" />
      <path d="M44 74 H156 L164 166 Q164 172 158 172 H42 Q36 172 36 166 Z" fill={s} />
      <path d="M44 74 H156 L158 98 Q100 112 42 98 Z" fill="#000" opacity=".12" />
      <path d="M48 82 L42 164" stroke="#fff" strokeOpacity=".15" strokeWidth="3" />
      <rect x="88" y="96" width="24" height="18" rx="4" fill={m} />
      <circle cx="100" cy="105" r="4" fill="#000" opacity=".25" />
      <path d="M42 166 H158" stroke="#000" strokeOpacity=".15" strokeWidth="2" strokeDasharray="4 3" />
    </g>
  ),
  brooch: ({ m, s, product }) => {
    const petals = product.id === 'LN-403' ? 8 : 5
    return (
      <g>
        {Array.from({ length: petals }).map((_, i) => (
          <ellipse key={i} cx="100" cy="66" rx={petals > 5 ? 13 : 20} ry="32" fill={petals > 5 ? s : m}
            stroke={m} strokeWidth="2.5" transform={`rotate(${(360 / petals) * i} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="17" fill={petals > 5 ? m : s} stroke={m} strokeWidth="3" />
        <circle cx="94" cy="94" r="4" fill="#fff" opacity=".6" />
      </g>
    )
  },
}

function shade(hex, pct) {
  const n = parseInt(hex.slice(1), 16)
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + (pct / 100) * (pct > 0 ? 255 - c : c))))
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

export function isDark(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255
  return 0.299 * r + 0.587 * g + 0.114 * b < 110
}
