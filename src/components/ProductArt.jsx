import { useId } from 'react'
import { METALS, STONES } from '../data/catalog.js'

// Draws an original vector illustration for each accessory category.
export default function ProductArt({ category, metal = 'gold', stone = 'emerald', className = '' }) {
  const uid = useId().replace(/:/g, '')
  const m = METALS[metal] ?? METALS.gold
  const s = STONES[stone] ?? STONES.emerald
  const M = `url(#m${uid})`
  const S = `url(#s${uid})`

  const Art = ART[category] ?? ART.Rings

  return (
    <svg className={`product-art ${className}`} viewBox="0 0 400 400" role="img" aria-label={`${category} illustration`}>
      <defs>
        <linearGradient id={`m${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={m.light} />
          <stop offset="0.45" stopColor={m.base} />
          <stop offset="1" stopColor={m.dark} />
        </linearGradient>
        <radialGradient id={`s${uid}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={s.light} />
          <stop offset="0.6" stopColor={s.base} />
          <stop offset="1" stopColor={s.base} />
        </radialGradient>
        <radialGradient id={`sh${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="370" rx="140" ry="14" fill={`url(#sh${uid})`} />
      <Art M={M} S={S} m={m} s={s} />
    </svg>
  )
}

const Shine = ({ d }) => <path d={d} fill="#fff" opacity="0.45" />

const ART = {
  Rings: ({ M, S, m }) => (
    <g>
      <ellipse cx="200" cy="250" rx="96" ry="104" fill="none" stroke={M} strokeWidth="22" />
      <ellipse cx="200" cy="252" rx="84" ry="92" fill="none" stroke={m.dark} strokeOpacity="0.25" strokeWidth="3" />
      <path d="M168 156 L182 118 L218 118 L232 156 Z" fill={M} />
      <polygon points="200,52 244,100 200,148 156,100" fill={S} stroke={m.dark} strokeOpacity="0.4" strokeWidth="2" />
      <polygon points="200,52 222,100 200,148 178,100" fill="#fff" opacity="0.18" />
      <line x1="156" y1="100" x2="244" y2="100" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      <Shine d="M186 72 L198 62 L192 90 Z" />
    </g>
  ),

  Necklaces: ({ M, S, m }) => (
    <g>
      <path d="M70 40 Q200 360 330 40" fill="none" stroke={M} strokeWidth="6" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M70 40 Q200 360 330 40" fill="none" stroke={m.base} strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="200" cy="206" r="9" fill="none" stroke={M} strokeWidth="5" />
      <path d="M200 216 C240 262 240 306 200 316 C160 306 160 262 200 216 Z" fill={S} stroke={M} strokeWidth="6" />
      <Shine d="M186 262 C188 246 196 238 202 236 C194 250 192 262 192 278 Z" />
    </g>
  ),

  Earrings: ({ M, S }) => (
    <g>
      {[135, 265].map((x, i) => (
        <g key={x} transform={`translate(0 ${i * 14})`}>
          <circle cx={x} cy="80" r="15" fill={M} />
          <circle cx={x - 4} cy="76" r="4" fill="#fff" opacity="0.6" />
          <line x1={x} y1="95" x2={x} y2="165" stroke={M} strokeWidth="5" strokeLinecap="round" />
          <circle cx={x} cy="168" r="7" fill={M} />
          <path d={`M${x} 176 C${x + 38} 222 ${x + 38} 280 ${x} 292 C${x - 38} 280 ${x - 38} 222 ${x} 176 Z`} fill={S} stroke={M} strokeWidth="5" />
          <Shine d={`M${x - 14} 232 C${x - 12} 216 ${x - 4} 206 ${x + 2} 202 C${x - 6} 218 ${x - 8} 232 ${x - 8} 248 Z`} />
        </g>
      ))}
    </g>
  ),

  Bracelets: ({ M, S, m }) => {
    const beads = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2
      return { x: 200 + 132 * Math.cos(a), y: 210 + 72 * Math.sin(a), r: 13 + 5 * Math.sin(a), depth: Math.sin(a) }
    }).sort((a, b) => a.depth - b.depth)
    return (
      <g>
        <ellipse cx="200" cy="210" rx="132" ry="72" fill="none" stroke={M} strokeWidth="12" />
        <ellipse cx="200" cy="214" rx="132" ry="72" fill="none" stroke={m.dark} strokeOpacity="0.2" strokeWidth="3" />
        {beads.map((b, i) => (
          <g key={i} opacity={b.depth < 0 ? 0.8 : 1}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={S} stroke={M} strokeWidth="3" />
            <circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.35} r={b.r * 0.28} fill="#fff" opacity="0.55" />
          </g>
        ))}
      </g>
    )
  },

  Watches: ({ M, S, m, s }) => (
    <g>
      <rect x="160" y="28" width="80" height="120" rx="14" fill={s.base} />
      <rect x="160" y="252" width="80" height="112" rx="14" fill={s.base} />
      {[60, 90, 120, 280, 310, 340].map((y) => (
        <line key={y} x1="172" y1={y} x2="228" y2={y} stroke="#fff" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="4 4" />
      ))}
      <rect x="276" y="188" width="18" height="24" rx="4" fill={M} />
      <circle cx="200" cy="200" r="82" fill={M} />
      <circle cx="200" cy="200" r="68" fill={s.base === '#232124' ? '#1d1b1d' : '#FBF8F1'} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        const r1 = i % 3 === 0 ? 50 : 56
        return (
          <line key={i} x1={200 + r1 * Math.sin(a)} y1={200 - r1 * Math.cos(a)} x2={200 + 62 * Math.sin(a)} y2={200 - 62 * Math.cos(a)}
            stroke={m.base} strokeWidth={i % 3 === 0 ? 4 : 2} strokeLinecap="round" />
        )
      })}
      <line x1="200" y1="200" x2="200" y2="152" stroke={m.dark} strokeWidth="5" strokeLinecap="round" />
      <line x1="200" y1="200" x2="236" y2="214" stroke={m.dark} strokeWidth="4" strokeLinecap="round" />
      <line x1="200" y1="210" x2="200" y2="144" stroke={S} strokeWidth="1.5" />
      <circle cx="200" cy="200" r="6" fill={M} />
      <path d="M150 160 A68 68 0 0 1 196 134" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),

  Bags: ({ M, S, m, s }) => (
    <g>
      <path d="M140 150 C140 54 260 54 260 150" fill="none" stroke={M} strokeWidth="11" strokeLinecap="round" />
      <path d="M88 150 L312 150 L332 330 Q333 348 314 348 L86 348 Q67 348 68 330 Z" fill={S} />
      <path d="M100 166 L300 166 L316 330 L84 330 Z" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="5 5" />
      <path d="M88 150 L312 150 L304 228 Q200 262 96 228 Z" fill={s.base} />
      <path d="M88 150 L312 150 L304 228 Q200 262 96 228 Z" fill="#000" opacity="0.12" />
      <rect x="182" y="226" width="36" height="26" rx="5" fill={M} />
      <circle cx="200" cy="239" r="4" fill={m.dark} />
      <Shine d="M110 170 L150 170 L140 300 L104 300 Z" />
    </g>
  ),

  Eyewear: ({ M, S, m }) => (
    <g>
      <path d="M72 186 L26 168 L22 176" fill="none" stroke={M} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M328 186 L374 168 L378 176" fill="none" stroke={M} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      {[132, 268].map((x) => (
        <g key={x}>
          <circle cx={x} cy="200" r="62" fill={S} opacity="0.72" />
          <circle cx={x} cy="200" r="62" fill="none" stroke={M} strokeWidth="10" />
          <path d={`M${x - 36} 172 A44 44 0 0 1 ${x - 4} 154`} fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <path d="M194 190 Q200 170 206 190" fill="none" stroke={M} strokeWidth="8" strokeLinecap="round" />
      <circle cx="180" cy="232" r="4" fill={m.dark} opacity="0.4" />
      <circle cx="220" cy="232" r="4" fill={m.dark} opacity="0.4" />
    </g>
  ),
}
