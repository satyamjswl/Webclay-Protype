import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'

const WORDS = ['brands.', 'websites.', 'experiences.', 'stories.', 'impact.']

/** QClay "WE CREATE" moment: tilted rows of giant type stream in opposite directions,
    rotate flat and collapse into one centred statement with cycling words. */
export default function KineticType() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    const rows = root.querySelectorAll('.kt-row')
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: '+=220%', scrub: 0.8, pin: root.querySelector('.kt-pin') } })
    tl.fromTo(root.querySelector('.kt-rows'), { rotate: -16, scale: 1.5 }, { rotate: 0, scale: 1, ease: 'power1.inOut', duration: 1 }, 0)
    rows.forEach((r, i) => tl.fromTo(r, { xPercent: i % 2 ? -30 : 0 }, { xPercent: i % 2 ? 0 : -30, ease: 'none', duration: 1 }, 0))
    tl.to(root.querySelector('.kt-bg'), { backgroundColor: '#F5F5F2', duration: 0.3 }, 0.75)
      .to(rows, { opacity: 0, duration: 0.25, stagger: 0.02 }, 0.75)
      .fromTo(root.querySelector('.kt-final'), { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.3 }, 0.85)
  })
  const line = 'WE CREATE • WE CREATE • WE CREATE • WE CREATE • '
  return (
    <section className="kt" ref={ref} aria-label="We create">
      <div className="kt-pin">
        <div className="kt-bg" />
        <div className="kt-rows" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <div key={i} className={`kt-row ${i % 2 ? 'is-alt' : ''}`}>{line}{line}</div>)}
        </div>
        <div className="kt-final">
          <h2>WE CREATE</h2>
          <p className="kt-cycle" aria-live="off">
            {WORDS.map((w, i) => <span key={w} style={{ '--i': i }}>{w}</span>)}
          </p>
        </div>
      </div>
    </section>
  )
}
