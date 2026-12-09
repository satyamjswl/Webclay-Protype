import React from 'react'

/* webclay mark - from the supplied logo file (white backing removed, cropped to the mark) */
export const MARK_PATHS = [
  ['M545.953 524.89C547.427 528.813 544.527 533 540.336 533H454.341C451.841 533 449.603 531.45 448.724 529.11L354.047 277.11C352.573 273.187 355.473 269 359.664 269H448.429C449.262 269 450.008 269.517 450.301 270.297L545.953 524.89Z', '#D30F13'],
  ['M157.063 279.814C155.097 274.583 158.964 269 164.552 269H247.659C250.159 269 252.397 270.55 253.276 272.89L347.953 524.89C349.427 528.813 346.527 533 342.336 533H256.341C253.841 533 251.603 531.45 250.724 529.11L157.063 279.814Z', '#D30F13'],
  ['M450.511 531.647C450.264 532.301 450.747 533 451.447 533H543.783C547.111 533 550.091 530.94 551.267 527.826L642.357 286.592C645.568 278.089 639.285 269 630.195 269H553.835C551.339 269 549.103 270.545 548.221 272.88L450.511 531.647Z', '#F81014'],
  ['M254.066 524.88C252.584 528.805 255.484 533 259.679 533H346.165C348.661 533 350.897 531.455 351.779 529.12L449.489 270.353C449.736 269.699 449.253 269 448.553 269H354.835C352.339 269 350.103 270.545 349.221 272.88L254.066 524.88Z', '#F60B0D'],
]
export const MARK_SHADE = ['M201.499 401H400.499L351.5 533H251.5L201.499 401Z', 'M400 401H599L550.001 533H450.001L400 401Z']

export const Mark = ({ size = 32, className }) => (
  <svg className={className} width={size * 1.75} height={size} viewBox="152 266 496 270" aria-hidden="true" style={{ isolation: 'isolate', overflow: 'visible' }}>
    {MARK_PATHS.map(([d, f], i) => <path key={i} d={d} fill={f} />)}
    {MARK_SHADE.map((d, i) => <path key={'s' + i} d={d} fill="#000" style={{ mixBlendMode: 'overlay' }} />)}
  </svg>
)

export const Logo = ({ light, className = '' }) => (
  <a href="#home" className={`logo ${light ? 'is-light' : ''} ${className}`} aria-label="webclay - back to top">
    <Mark /> <span>webclay</span>
  </a>
)

export const ArrowR = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
)
export const ArrowUR = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12L12 4M5 4h7v7" /></svg>
)

/** Pill button with rolling label + rotating arrow chip */
export function Btn({ href, children, variant = 'red', icon = 'r', onClick, type, ...rest }) {
  const inner = (
    <>
      <span className="btn-roll"><span data-t={typeof children === 'string' ? children : undefined}>{children}</span></span>
      <span className="btn-ic">{icon === 'ur' ? <ArrowUR /> : <ArrowR />}</span>
    </>
  )
  const cls = `btn btn--${variant}`
  if (href) return <a href={href} className={cls} data-cursor="hov" onClick={onClick} {...rest}>{inner}</a>
  return <button type={type || 'button'} className={cls} data-cursor="hov" onClick={onClick} {...rest}>{inner}</button>
}

export const Eyebrow = ({ children, light }) => <span className={`eyebrow ${light ? 'is-light' : ''}`}>{children}</span>

/** Splits text into masked words for reveal animations. Keeps <em>/<strong> spans via parts array. */
export function SplitWords({ parts, className = '' }) {
  let i = 0
  return (
    <>
      {parts.map((p, pi) => {
        const text = typeof p === 'string' ? p : p.t
        const Tag = typeof p === 'string' ? React.Fragment : p.tag || 'em'
        const words = text.split(' ').filter(Boolean)
        const content = words.map((w, wi) => (
          <React.Fragment key={wi}><span className={`w ${className}`}><span style={{ '--i': i++ }}>{w}</span></span>{' '}</React.Fragment>
        ))
        return Tag === React.Fragment ? <React.Fragment key={pi}>{content}</React.Fragment> : <React.Fragment key={pi}><Tag className={p.cls}>{content}</Tag>{' '}</React.Fragment>
      })}
    </>
  )
}

export const Placeholder = ({ children }) => <span className="ph">{children}</span>
