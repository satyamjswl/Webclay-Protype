import React from 'react'

/* Four different animated scenes for the About cards (inline SVG + CSS keyframes, see styles.css "About scenes").
   Each scene is drawn on a 400 x 170 canvas that sits inside the rounded "pill" window.
   Resting pose = final pose, so with reduced motion the scenes are still complete pictures. */

const Grad = ({ id, a, b, c }) => (
  <radialGradient id={id} cx=".32" cy=".25" r=".85">
    <stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c} />
  </radialGradient>
)

/* ---------- 1 · clay stones: all grey, one red stone that shines ---------- */
const STONES = [
  'M-30,2 C-30,-16 -12,-26 6,-24 C24,-22 34,-8 32,6 C30,20 14,26 -4,26 C-20,26 -30,16 -30,2Z',
  'M-28,6 C-30,-10 -16,-22 2,-22 C20,-22 30,-12 28,4 C26,18 12,24 -6,24 C-20,24 -27,18 -28,6Z',
  'M-26,0 C-24,-16 -6,-24 10,-20 C26,-16 32,-2 28,10 C24,22 6,24 -10,22 C-22,20 -28,12 -26,0Z',
  'M-26,0 C-26,-15 -14,-25 0,-25 C15,-25 26,-14 26,0 C26,14 15,24 0,24 C-14,24 -26,14 -26,0Z',
]

/* Matte clay stone: gradient body + grain (filter) + soft top-left light. `blur` pushes it back like a depth-of-field blur. */
function Stone({ x, y, s = 1, shape = 0, fill = 'sA-grey', d = 6, dl = 0, r = 4, lift = 9, blur = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} style={{ transformBox: 'view-box', transformOrigin: '0 0', '--d': `${d}s`, '--dl': `${dl}s`, '--r': `${r}deg`, '--y': `-${lift}px` }} filter={blur ? `url(#sA-blur${blur})` : undefined}>
      <ellipse className="ab-sh" cx="2" cy="27" rx="26" ry="5" fill="#101014" opacity={blur ? '.07' : '.15'} />
      <g className="ab-fl">
        <path d={STONES[shape]} fill={`url(#${fill})`} filter="url(#sA-clay)" />
        <ellipse cx="-10" cy="-11" rx="11" ry="5.5" fill="#fff" opacity=".42" transform="rotate(-24 -10 -11)" />
      </g>
    </g>
  )
}

/* The red stone: same clay, plus a warm glow, a light sweep that glides across it and twinkling sparkles. */
function RedStone({ x, y, s = 1.7 }) {
  /* position on an outer <g>, size baked into the path, so the twinkle animation (which owns `transform` on the path) can't move it */
  const sp = (cx, cy, k, dl) => {
    const a = 7 * k, b = 1.8 * k
    return <g key={dl} transform={`translate(${cx} ${cy})`}><path className="ab-star" d={`M0,${-a} L${b},${-b} L${a},0 L${b},${b} L0,${a} L${-b},${b} L${-a},0 L${-b},${-b}Z`} fill="#e10613" style={{ '--dl': `${dl}s` }} /></g>
  }
  return (
    <g>
      <circle className="ab-glow" cx={x} cy={y} r="62" fill="url(#sA-glow)" />
      <g transform={`translate(${x} ${y}) scale(${s})`} style={{ transformBox: 'view-box', transformOrigin: '0 0', '--d': '5.2s', '--dl': '-1s', '--r': '3deg', '--y': '-8px' }}>
        <ellipse className="ab-sh" cx="2" cy="27" rx="26" ry="5" fill="#7a0008" opacity=".28" />
        <g className="ab-fl">
          <path d={STONES[0]} fill="url(#sA-red)" filter="url(#sA-clayR)" />
          <g clipPath="url(#sA-clip)"><g transform="rotate(24)"><rect className="ab-sheen" x="-70" y="-60" width="26" height="120" fill="url(#sA-sweep)" /></g></g>
          <ellipse cx="-10" cy="-11" rx="12" ry="6" fill="#fff" opacity=".6" transform="rotate(-24 -10 -11)" />
          <ellipse cx="-14" cy="-13" rx="4" ry="2" fill="#fff" opacity=".95" transform="rotate(-24 -14 -13)" />
        </g>
      </g>
      {sp(x + 44, y - 40, 1.2, 0)}{sp(x - 52, y - 24, 0.8, -1.2)}{sp(x + 62, y + 8, 0.6, -2.1)}
    </g>
  )
}

export function SceneStones() {
  return (
    <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet" role="presentation">
      <defs>
        <Grad id="sA-grey" a="#f3f3f5" b="#c4c4cb" c="#8a8a94" />
        <Grad id="sA-greyD" a="#dcdce1" b="#a9a9b2" c="#6f6f79" />
        <Grad id="sA-red" a="#ff8d94" b="#e10613" c="#7d030a" />
        <radialGradient id="sA-glow"><stop offset="0" stopColor="#e10613" stopOpacity=".34" /><stop offset=".6" stopColor="#e10613" stopOpacity=".1" /><stop offset="1" stopColor="#e10613" stopOpacity="0" /></radialGradient>
        <linearGradient id="sA-sweep" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <clipPath id="sA-clip"><path d={STONES[0]} /></clipPath>
        <filter id="sA-blur1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" /></filter>
        <filter id="sA-blur2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4.5" /></filter>
        {/* red stone: same clay, gentler grain so the colour stays rich */}
        <filter id="sA-clayR" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n1" />
          <feColorMatrix in="n1" type="matrix" values="0 0 0 0 .3  0 0 0 0 0  0 0 0 0 .03  1 0 0 0 -.5" result="dk" />
          <feComposite in="dk" in2="SourceGraphic" operator="in" result="dk2" />
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="11" result="n2" />
          <feColorMatrix in="n2" type="matrix" values="0 0 0 0 1  0 0 0 0 .6  0 0 0 0 .6  .7 0 0 0 -.36" result="lt" />
          <feComposite in="lt" in2="SourceGraphic" operator="in" result="lt2" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="dk2" /><feMergeNode in="lt2" /></feMerge>
        </filter>
        {/* grainy, matte clay surface - fine speckle in dark and light, clipped to the shape */}
        <filter id="sA-clay" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4" result="n1" />
          <feColorMatrix in="n1" type="matrix" values="0 0 0 0 .12  0 0 0 0 .1  0 0 0 0 .14  1.2 0 0 0 -.55" result="dk" />
          <feComposite in="dk" in2="SourceGraphic" operator="in" result="dk2" />
          <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="11" result="n2" />
          <feColorMatrix in="n2" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .9 0 0 0 -.42" result="lt" />
          <feComposite in="lt" in2="SourceGraphic" operator="in" result="lt2" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="dk2" /><feMergeNode in="lt2" /></feMerge>
        </filter>
      </defs>
      {/* far, out-of-focus stones */}
      <Stone x={40} y={118} s={1.0} shape={2} fill="sA-greyD" d={7} dl={-2} r={-4} blur={2} lift={6} />
      <Stone x={360} y={46} s={0.95} shape={1} fill="sA-greyD" d={6.4} dl={-3} r={5} blur={2} lift={6} />
      <Stone x={332} y={128} s={0.7} shape={3} fill="sA-greyD" d={5.8} dl={-1} r={-5} blur={1} lift={6} />
      {/* near, in-focus grey stones */}
      <Stone x={96} y={96} s={1.3} shape={1} fill="sA-grey" d={6.5} dl={-1.5} r={-5} />
      <Stone x={146} y={132} s={0.72} shape={3} fill="sA-grey" d={5.2} dl={-.5} r={6} lift={7} />
      <Stone x={284} y={100} s={1.25} shape={2} fill="sA-grey" d={6.8} dl={-2.5} r={4} />
      <Stone x={254} y={40} s={0.6} shape={0} fill="sA-grey" d={5.6} dl={-3.2} r={-6} lift={6} />
      <Stone x={176} y={36} s={0.5} shape={3} fill="sA-grey" d={4.9} dl={-1.9} r={6} lift={5} />
      {/* the one that shines */}
      <RedStone x={206} y={90} />
    </svg>
  )
}

/* ---------- 2 · test tubes + lab ---------- */
const WAVE = 'M-60,0 q10,-5 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 V130 H-60Z'

function Liquid({ clip, level, color, dark, bubbles = [], speed = 2.6 }) {
  return (
    <g clipPath={`url(#${clip})`}>
      <g transform={`translate(0 ${-level})`}>
        <path className="ab-wave is-back" d={WAVE} fill={dark} opacity=".55" style={{ '--d': `${speed + 1.1}s` }} />
        <path className="ab-wave" d={WAVE} fill={color} style={{ '--d': `${speed}s` }} />
      </g>
      {bubbles.map(([cx, r, rise, dl, d], i) => (
        <circle key={i} className="ab-bub" cx={cx} cy={-8} r={r} fill="#fff" style={{ '--rise': `-${rise}px`, '--dl': `${dl}s`, '--d': `${d}s` }} />
      ))}
    </g>
  )
}

const TUBE = 'M-11,-92 V-11 A11,11 0 0 0 11,-11 V-92Z'

function Tube({ x, level, color, dark, bubbles, speed, tilt = 0 }) {
  return (
    <g transform={`translate(${x} 146) rotate(${tilt})`}>
      <path d={TUBE} fill="rgba(255,255,255,.55)" />
      <Liquid clip="sB-tube" level={level} color={color} dark={dark} bubbles={bubbles} speed={speed} />
      <path d={TUBE} fill="none" stroke="rgba(16,16,20,.22)" strokeWidth="1.2" />
      <path d="M-11,-92 V-11 A11,11 0 0 0 11,-11 V-92" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".9" transform="scale(.82 .98) translate(0 -1)" />
      <rect x="-14" y="-96" width="28" height="6" rx="3" fill="#fff" stroke="rgba(16,16,20,.2)" />
      <rect x="-7" y="-80" width="3" height="46" rx="1.5" fill="#fff" opacity=".8" />
    </g>
  )
}

export function SceneLab() {
  const FLASK = 'M-8,-88 V-62 L-30,-14 Q-34,0 -20,0 H20 Q34,0 30,-14 L8,-62 V-88Z'
  const BEAKER = 'M-24,-70 V-5 Q-24,0 -19,0 H19 Q24,0 24,-5 V-70Z'
  return (
    <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet" role="presentation">
      <defs>
        <clipPath id="sB-tube"><path d={TUBE} /></clipPath>
        <clipPath id="sB-flask"><path d={FLASK} /></clipPath>
        <clipPath id="sB-beaker"><path d={BEAKER} /></clipPath>
        <Grad id="sB-clay" a="#fff4e4" b="#e9d9bf" c="#b79f7c" />
        <Grad id="sB-rubber" a="#ff9aa0" b="#e10613" c="#86030b" />
      </defs>

      {/* bench */}
      <rect x="20" y="150" width="360" height="9" rx="4.5" fill="#101014" opacity=".08" />

      {/* flask with vapour */}
      <g transform="translate(76 150)">
        <path d={FLASK} fill="rgba(255,255,255,.55)" />
        <Liquid clip="sB-flask" level={34} color="#e10613" dark="#8e030b" speed={2.2}
          bubbles={[[-10, 2.6, 34, 0, 2.6], [6, 2, 40, -1.1, 3], [12, 3, 28, -.5, 2.2], [-2, 1.8, 44, -1.7, 3.4]]} />
        <path d={FLASK} fill="none" stroke="rgba(16,16,20,.22)" strokeWidth="1.2" />
        <path d="M-6,-84 V-60 L-26,-14" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".85" />
        <rect x="-12" y="-93" width="24" height="6" rx="3" fill="#fff" stroke="rgba(16,16,20,.2)" />
        {[[-2, 0], [5, -1.4], [-5, -2.6]].map(([dx, dl], i) => (
          <circle key={i} className="ab-vap" cx={dx} cy={-98} r={4.5} fill="#fff" stroke="rgba(16,16,20,.1)" style={{ '--dl': `${dl}s` }} />
        ))}
      </g>

      {/* tray + tubes */}
      <rect x="138" y="144" width="124" height="14" rx="7" fill="url(#sB-clay)" />
      <rect x="138" y="144" width="124" height="14" rx="7" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.2" />
      <Tube x={166} level={50} color="#315bff" dark="#1a2f9a" speed={2.4} tilt={-1}
        bubbles={[[-3, 2.2, 44, 0, 2.8], [4, 1.8, 40, -1.2, 3.2]]} />
      <Tube x={200} level={66} color="#e10613" dark="#8e030b" speed={2.0}
        bubbles={[[0, 2.6, 58, -.4, 2.4], [-4, 1.8, 52, -1.4, 3], [5, 2.2, 56, -2, 2.6]]} />
      <Tube x={234} level={40} color="#9b7bff" dark="#5a3fc4" speed={2.8} tilt={1}
        bubbles={[[2, 2.2, 32, -.8, 2.6]]} />

      {/* dropper over beaker */}
      <g transform="translate(326 150)">
        <path d={BEAKER} fill="rgba(255,255,255,.55)" />
        <Liquid clip="sB-beaker" level={28} color="#315bff" dark="#1a2f9a" speed={2.5}
          bubbles={[[-6, 2, 24, -.6, 2.8], [8, 1.8, 20, -1.6, 3.2]]} />
        <path d={BEAKER} fill="none" stroke="rgba(16,16,20,.22)" strokeWidth="1.2" />
        <path d="M-24,-70 H-30" stroke="rgba(16,16,20,.22)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M-17,-64 V-12" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".85" />
        {[-52, -42, -32].map((y) => <path key={y} d={`M16,${y} h6`} stroke="rgba(16,16,20,.3)" strokeWidth="1.2" strokeLinecap="round" />)}
        <ellipse className="ab-ripple" cx="0" cy="-28" rx="18" ry="3.2" fill="none" stroke="#fff" strokeWidth="1.6" />
      </g>
      <g transform="translate(326 16)">
        <path d="M-4,22 V52 L-1.5,64 H1.5 L4,52 V22Z" fill="rgba(255,255,255,.7)" stroke="rgba(16,16,20,.25)" strokeWidth="1.1" />
        <path d="M-8,24 Q-13,-4 0,-6 Q13,-4 8,24Z" fill="url(#sB-rubber)" />
        <ellipse cx="-3" cy="6" rx="2.4" ry="5" fill="#fff" opacity=".4" />
        <path className="ab-drop" d="M0,-5 C4,1 6,5 0,9 C-6,5 -4,1 0,-5Z" transform="translate(0 66)" fill="#315bff" />
      </g>
    </svg>
  )
}

/* ---------- 3 · creative + strategic: clay paint blobs, a route, a bullseye ---------- */
export function SceneTarget() {
  return (
    <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet" role="presentation">
      <defs>
        <Grad id="sC-red" a="#ff9aa0" b="#e10613" c="#86030b" />
        <Grad id="sC-blue" a="#c3cfff" b="#315bff" c="#182c92" />
        <Grad id="sC-cream" a="#ffffff" b="#efeae0" c="#bdb5a6" />
        <Grad id="sC-sun" a="#fff0b0" b="#ffc83d" c="#c98a00" />
        <Grad id="sC-ink" a="#7a7a86" b="#2a2a32" c="#08080b" />
      </defs>

      {/* strategy route */}
      <path className="ab-route" d="M112,132 Q168,162 228,124" fill="none" stroke="#101014" strokeOpacity=".4" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2 8" />

      {/* paint blobs = the creative part */}
      <g transform="translate(62 100)" style={{ '--d': '5.6s', '--dl': '-1s', '--r': '6deg', '--y': '-8px' }}>
        <ellipse className="ab-sh" cx="2" cy="22" rx="20" ry="4" fill="#101014" opacity=".15" />
        <g className="ab-fl"><path d="M-20,2 C-22,-14 -6,-22 8,-18 C22,-14 24,2 18,12 C12,22 -6,22 -14,16 C-18,12 -20,8 -20,2Z" fill="url(#sC-red)" /><ellipse cx="-7" cy="-9" rx="7" ry="3.6" fill="#fff" opacity=".4" transform="rotate(-25 -7 -9)" /></g>
      </g>
      <g transform="translate(114 62)" style={{ '--d': '4.8s', '--dl': '-2s', '--r': '-6deg', '--y': '-9px' }}>
        <ellipse className="ab-sh" cx="1" cy="17" rx="15" ry="3.4" fill="#101014" opacity=".14" />
        <g className="ab-fl"><path d="M-15,0 C-16,-11 -4,-16 6,-13 C16,-10 18,2 13,9 C8,16 -6,16 -11,10 C-14,7 -15,4 -15,0Z" fill="url(#sC-blue)" /><ellipse cx="-5" cy="-6" rx="5.5" ry="2.8" fill="#fff" opacity=".45" transform="rotate(-25 -5 -6)" /></g>
      </g>
      <g transform="translate(140 112)" style={{ '--d': '5.2s', '--dl': '-.6s', '--r': '8deg', '--y': '-7px' }}>
        <ellipse className="ab-sh" cx="1" cy="15" rx="13" ry="3" fill="#101014" opacity=".14" />
        <g className="ab-fl"><circle r="13" fill="url(#sC-sun)" /><ellipse cx="-4" cy="-6" rx="5" ry="2.6" fill="#fff" opacity=".5" transform="rotate(-25 -4 -6)" /></g>
      </g>

      {/* bullseye */}
      <g transform="translate(285 85)">
        <ellipse cx="4" cy="56" rx="48" ry="6" fill="#101014" opacity=".14" />
        <g className="ab-target">
          <circle r="54" fill="url(#sC-cream)" />
          <circle r="54" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="1.4" />
          <circle r="42" fill="url(#sC-red)" />
          <circle r="29" fill="url(#sC-cream)" />
          <circle r="16" fill="url(#sC-blue)" />
          <circle r="5" fill="#fff" opacity=".9" />
          <ellipse cx="-22" cy="-34" rx="14" ry="6" fill="#fff" opacity=".35" transform="rotate(-40 -22 -34)" />
        </g>
        <circle className="ab-ring" r="20" fill="none" stroke="#e10613" strokeWidth="2.4" />
        {[[-46, -30, '#ffc83d'], [48, -26, '#315bff'], [40, 40, '#e10613'], [-40, 38, '#9b7bff']].map(([x, y, c], i) => (
          <circle key={i} className="ab-pop" cx={x} cy={y} r="4.2" fill={c} style={{ '--dl': `${i * 0.04}s` }} />
        ))}
      </g>

      {/* arrow */}
      <g transform="rotate(-16 285 85)">
        <g className="ab-arrow">
          <rect x="204" y="83.4" width="68" height="3.2" rx="1.6" fill="url(#sC-ink)" />
          <path d="M285,85 L270,78.5 Q273,85 270,91.5Z" fill="url(#sC-ink)" />
          <path d="M204,85 L190,76 H201 L212,85 L201,94 H190Z" fill="url(#sC-red)" />
          <path d="M214,85 L204,79 H210 L218,85 L210,91 H204Z" fill="url(#sC-blue)" />
        </g>
      </g>
    </svg>
  )
}

/* ---------- 4 · a rocket climbing through clouds (night) ---------- */
const CLOUDS_BACK = [[24, 124, 0.9], [150, 142, 1.1], [270, 118, 0.8], [350, 140, 1]]
const CLOUDS_FRONT = [[40, 158, 1.5], [200, 166, 1.8], [340, 156, 1.4]]

const Cloud = ({ x, y, s, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cx="0" cy="0" r="14" /><circle cx="18" cy="-9" r="19" /><circle cx="40" cy="-1" r="15" /><rect x="-14" y="-1" width="68" height="15" rx="7.5" />
  </g>
)

export function SceneRocket() {
  return (
    <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet" role="presentation">
      <defs>
        <linearGradient id="sD-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0e2a" /><stop offset=".6" stopColor="#2a1646" /><stop offset="1" stopColor="#5a1736" />
        </linearGradient>
        <linearGradient id="sD-cloudB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d6fb8" /><stop offset="1" stopColor="#4c3a86" /></linearGradient>
        <linearGradient id="sD-cloudF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#f2c9d6" /></linearGradient>
        <Grad id="sD-red" a="#ff9aa0" b="#e10613" c="#7c030a" />
        <Grad id="sD-blue" a="#c3cfff" b="#315bff" c="#182c92" />
        <Grad id="sD-cream" a="#ffffff" b="#efeae0" c="#b9b1a2" />
        <linearGradient id="sD-flame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset=".45" stopColor="#ffb020" /><stop offset="1" stopColor="#e10613" stopOpacity="0" /></linearGradient>
        <g id="sD-back">{CLOUDS_BACK.map(([x, y, s], i) => <Cloud key={i} x={x} y={y} s={s} fill="url(#sD-cloudB)" />)}</g>
        <g id="sD-front">{CLOUDS_FRONT.map(([x, y, s], i) => <Cloud key={i} x={x} y={y} s={s} fill="url(#sD-cloudF)" />)}</g>
      </defs>
      <rect width="400" height="170" fill="url(#sD-sky)" />

      {[[34, 30, 1.4, 0], [96, 52, 1, -1.2], [170, 22, 1.6, -.6], [248, 40, 1.1, -2], [318, 24, 1.5, -1.6], [372, 62, 1, -.3], [60, 92, 1, -2.4], [210, 64, 1.2, -1.8]].map(([x, y, r, dl], i) => (
        <circle key={i} className="ab-star" cx={x} cy={y} r={r} fill="#fff" style={{ '--dl': `${dl}s` }} />
      ))}

      <g className="ab-drift is-slow" opacity=".75"><use href="#sD-back" /><use href="#sD-back" x="400" /></g>

      {/* rocket */}
      <g transform="translate(212 76) rotate(38) scale(1.18)">
        <g className="ab-rk">
          {[0, 1, 2].map((i) => <circle key={i} className="ab-puff" cx={(i - 1) * 3} cy="30" r="7" fill="#fff" style={{ '--dl': `${-i * 0.7}s` }} />)}
          <path className="ab-flame" d="M-8,24 Q0,64 8,24Z" fill="url(#sD-flame)" />
          <path d="M-12,8 L-26,30 L-12,24Z" fill="url(#sD-blue)" />
          <path d="M12,8 L26,30 L12,24Z" fill="url(#sD-blue)" />
          <path d="M0,-40 C16,-26 18,0 13,26 H-13 C-18,0 -16,-26 0,-40Z" fill="url(#sD-red)" />
          <path d="M-9,-14 C-8,-26 -4,-32 -1,-35" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".45" />
          <rect x="-14" y="18" width="28" height="7" rx="3.5" fill="url(#sD-cream)" />
          <circle cy="-8" r="8.5" fill="url(#sD-cream)" />
          <circle cy="-8" r="6" fill="#9db6ff" stroke="#fff" strokeWidth="1.2" />
          <ellipse cx="-2" cy="-10.5" rx="2.4" ry="1.4" fill="#fff" opacity=".9" transform="rotate(-30 -2 -10.5)" />
        </g>
      </g>

      <g className="ab-drift"><use href="#sD-front" /><use href="#sD-front" x="400" /></g>
    </svg>
  )
}

export const SCENES = [SceneStones, SceneLab, SceneTarget, SceneRocket]
