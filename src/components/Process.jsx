import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { STEPS } from '../data/config.js'
import { Eyebrow, Mark } from './ui.jsx'

const VIS = [
  <div className="pv-notes">{['Goals', 'Audience', 'Challenges', 'Brand story', 'Must-haves', 'Success'].map((n, i) => <span key={n} style={{ '--r': `${[-3, 2, -1, 3, -2, 1][i]}deg` }}>{n}</span>)}</div>,
  <div className="pv-bars">{[40, 62, 35, 80, 52, 92, 48].map((h, k) => <i key={k} className={k === 5 ? 'you' : k === 3 ? 'op' : ''} style={{ '--h': `${h}%`, '--k': k }} />)}</div>,
  <div className="pv-wire"><i className="n" /><i className="h" /><i className="sw"><b /><b /><b /><b /></i><i /><i /><i /></div>,
  <div className="pv-code"><span className="c">// build</span><br /><span className="k">const</span> site = build({'{'}<br />&nbsp;&nbsp;responsive: <span className="k">true</span>,<br />&nbsp;&nbsp;accessible: <span className="k">true</span>,<br />&nbsp;&nbsp;fast: <span className="k">true</span><br />{'}'})</div>,
  <div className="pv-launch"><div className="pv-win"><Mark size={26} /> Your site is live.</div><span className="live">Live</span></div>,
]

/** Journey: a hand-drawn line snakes down the page as you scroll, lighting each stage. */
export default function Process() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    const path = root.querySelector('.pr-path')
    const len = path.getTotalLength()
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
    gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root.querySelector('.pr-stages'), start: 'top 60%', end: 'bottom 70%', scrub: 0.5 } })
    gsap.to(root.querySelector('.pr-rail i'), { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.querySelector('.pr-stages'), start: 'top 60%', end: 'bottom 70%', scrub: 0.5 } })
    root.querySelectorAll('.pr-stage').forEach((s) => {
      gsap.fromTo(s, { opacity: 0.25, y: 60 }, { opacity: 1, y: 0, ease: 'power2.out', scrollTrigger: { trigger: s, start: 'top 85%', end: 'top 50%', scrub: 0.6, toggleClass: { targets: s, className: 'is-on' } } })
    })
  })
  return (
    <section id="process" className="process" ref={ref} data-header="dark" aria-labelledby="pr-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow light>Our approach</Eyebrow>
            <h2 id="pr-h" className="h2 rise">Good design doesn't happen by accident. <span className="dim">There's a process behind it.</span></h2>
          </div>
          <p className="lead rise">Five stages, one direction. Every decision is grounded in your business before a single pixel is placed.</p>
        </div>
        <div className="pr-stages">
          <svg className="pr-svg" viewBox="0 0 1000 2000" preserveAspectRatio="none" aria-hidden="true">
            <path className="pr-path" d="M250 40 C 250 260, 750 160, 750 400 S 250 560, 250 800 S 760 940, 750 1200 S 240 1360, 250 1600 S 750 1760, 750 1960" />
          </svg>
          <div className="pr-rail" aria-hidden="true"><i /></div>
          {STEPS.map(([t, d], i) => (
            <article className={`pr-stage ${i % 2 ? 'is-right' : ''}`} key={t}>
              <div className="pr-text">
                <span className="pr-n">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
              <div className="pr-vis" aria-hidden="true">{VIS[i]}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
