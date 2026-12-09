import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { SHOW } from '../data/art.js'
import { Eyebrow } from './ui.jsx'

const STATEMENT = 'Every detail is an opportunity to make an impression.'

/** Words fill in as you scroll, then three columns of brand touchpoints drift at different speeds. */
export default function Showcase() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelectorAll('.sc-word'), { opacity: 0.12 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: root.querySelector('.sc-statement'), start: 'top 80%', end: 'bottom 45%', scrub: true },
    })
    const mm = gsap.matchMedia()
    mm.add('(min-width: 721px)', () => {
      root.querySelectorAll('.sc-col').forEach((c, i) => {
        gsap.fromTo(c, { yPercent: [8, -4, 14][i] }, { yPercent: [-10, 6, -14][i], ease: 'none', scrollTrigger: { trigger: root.querySelector('.sc-gal'), start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
    root.querySelectorAll('.sc-item').forEach((it) => {
      gsap.fromTo(it, { clipPath: 'inset(30% 10% 0% 10% round 28px)', scale: 0.92 }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', scale: 1, ease: 'power2.out', scrollTrigger: { trigger: it, start: 'top 95%', end: 'top 55%', scrub: 0.6 } })
    })
  })
  const cols = [[SHOW[0], SHOW[4]], [SHOW[1], SHOW[3], SHOW[7]], [SHOW[2], SHOW[5], SHOW[6]]]
  return (
    <section className="showcase" ref={ref} aria-labelledby="sc-h">
      <div className="wrap">
        <Eyebrow>A closer look</Eyebrow>
        <h2 id="sc-h" className="sc-statement">
          {STATEMENT.split(' ').map((w, i) => <span key={i} className={`sc-word ${i >= 5 ? 'is-red' : ''}`}>{w} </span>)}
        </h2>
        <p className="lead sc-lead">One design language, carried from the business card to the browser. Consistency is what turns a look into a brand.</p>
        <div className="sc-gal">
          {cols.map((col, ci) => (
            <div className="sc-col" key={ci}>
              {col.map((s) => (
                <figure className="sc-item" key={s.cap} data-cursor="view">
                  {s.img ? <img src={s.img} alt={s.cap} loading="lazy" /> : <div className="sc-art" dangerouslySetInnerHTML={{ __html: s.svg }} />}
                  <figcaption>{s.cap}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
