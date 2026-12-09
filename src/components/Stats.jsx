import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { STATS } from '../data/config.js'
import { Eyebrow, Placeholder } from './ui.jsx'

export default function Stats() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    root.querySelectorAll('[data-to]').forEach((el) => {
      const to = +el.dataset.to, suf = el.dataset.suf, o = { v: 0 }
      gsap.to(o, { v: to, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString() + suf } })
    })
    gsap.fromTo(root.querySelector('.st-bgw'), { xPercent: 10 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: root, scrub: true } })
  })
  return (
    <section className="stats" ref={ref} aria-labelledby="st-h">
      <div className="st-bgw" aria-hidden="true">impact impact</div>
      <div className="wrap">
        <Eyebrow light>Our impact</Eyebrow>
        <h2 id="st-h" className="h2 rise">Creative thinking. Meaningful outcomes.</h2>
        <div className="st-grid">
          {STATS.map((s) => (
            <div className="st" key={s.label}>
              {s.verified
                ? <div className="st-num" data-to={s.value} data-suf={s.suffix}>{s.value.toLocaleString()}{s.suffix}</div>
                : <div className="st-num">-</div>}
              <div className="st-lbl">{s.label}</div>
              <div className="st-sub">{s.sub}</div>
              {!s.verified && <Placeholder>Placeholder - add verified figure</Placeholder>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
