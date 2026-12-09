import React, { useEffect, useRef, useState } from 'react'
import { ScrollTrigger, lockScroll } from '../lib/motion.js'
import { Logo, Btn } from './ui.jsx'

export const NAV = [
  ['Home', '#home'], ['Work', '#work'], ['Services', '#services'], ['About', '#about'], ['Process', '#process'], ['Contact', '#contact'],
]

export default function Header() {
  const [active, setActive] = useState('#home')
  const [hover, setHover] = useState(null)
  const [open, setOpen] = useState(false)
  const [state, setState] = useState({ scrolled: false, hidden: false, dark: false })
  const linksRef = useRef(null)
  const [dotX, setDotX] = useState(0)
  const burger = useRef(null)

  // Active section + scrolled/hidden state
  useEffect(() => {
    const triggers = NAV.map(([, id]) => {
      const el = document.querySelector(id)
      return el && ScrollTrigger.create({ trigger: el, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => s.isActive && setActive(id) })
    })
    // sections with dark backgrounds flip the header to light text
    const darks = [...document.querySelectorAll('[data-header="dark"]')].map((el) =>
      ScrollTrigger.create({ trigger: el, start: 'top 40px', end: 'bottom 40px', onToggle: (s) => setState((p) => ({ ...p, dark: s.isActive })) }))
    let last = 0
    const st = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        setState((p) => ({ ...p, scrolled: y > 40, hidden: y > 600 && y > last }))
        last = y
      },
    })
    return () => { triggers.forEach((t) => t && t.kill()); darks.forEach((t) => t.kill()); st.kill() }
  }, [])

  // Moving dot indicator under the hovered / active link
  useEffect(() => {
    const ul = linksRef.current
    if (!ul) return
    const a = ul.querySelector(`a[href="${hover || active}"]`)
    if (a) setDotX(a.offsetLeft + a.offsetWidth / 2)
  }, [hover, active])

  useEffect(() => {
    lockScroll(open)
    const onKey = (e) => { if (e.key === 'Escape' && open) { setOpen(false); burger.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const cls = ['hdr', state.scrolled && 'is-scrolled', state.hidden && !open && 'is-hidden', (state.dark || open) && 'is-dark', open && 'is-open'].filter(Boolean).join(' ')
  return (
    <>
      <header className={cls}>
        <div className="wrap hdr-in">
          <Logo light={state.dark || open} />
          <nav aria-label="Primary" className="hdr-nav">
            <ul ref={linksRef} onMouseLeave={() => setHover(null)}>
              {NAV.map(([t, h]) => (
                <li key={h}><a href={h} className={active === h ? 'is-on' : ''} onMouseEnter={() => setHover(h)} aria-current={active === h ? 'true' : undefined}>{t}</a></li>
              ))}
              <span className="hdr-dot" style={{ transform: `translateX(${dotX}px)` }} aria-hidden="true" />
            </ul>
          </nav>
          <div className="hdr-r">
            <a href="#contact" className="talk" data-cursor="hov"><i />Let's Talk <span aria-hidden="true">↗</span></a>
            <button ref={burger} className="burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mmenu" aria-label={open ? 'Close menu' : 'Open menu'}>
              <span className="burger-t">{open ? 'close' : 'menu'}</span><span className="burger-l"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>
      <div id="mmenu" className={`mmenu ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
        <div className="wrap mmenu-in">
          <ol>
            {NAV.map(([t, h], i) => (
              <li key={h} style={{ '--i': i }}><a href={h} onClick={() => setOpen(false)}><span>0{i + 1}</span>{t}</a></li>
            ))}
          </ol>
          <div className="mmenu-foot">
            <p>Independent digital creative studio.<br />Strategy · Design · Technology</p>
            <Btn href="#contact" icon="ur" onClick={() => setOpen(false)}>Let's Talk</Btn>
          </div>
        </div>
      </div>
    </>
  )
}
