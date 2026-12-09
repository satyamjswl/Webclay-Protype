import React, { useRef, useMemo } from 'react'
import { gsap, useGsap } from '../lib/motion.js'

const LINES = [['WE DESIGN', 'BRANDS'], ['WE BUILD', 'WEBSITES'], ['WE CRAFT', 'INTERFACES'], ['WE CREATE', 'CAMPAIGNS'], ['WE PRODUCE', 'FILMS'], ['WE SHAPE', 'STRATEGY']]

/** QClay "ON DRIBBBLE / ON INSTAGRAM" moment: a block of giant lines held in 3D perspective
    that straightens as you scroll, with a colour sweep and drifting particles. */
export default function SkewList() {
  const ref = useRef(null)
  const dots = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    l: (i * 37) % 100, t: (i * 53) % 100, s: 4 + (i % 4) * 3, c: ['#E10613', '#315BFF', '#929292', '#101014'][i % 4], d: (i % 5) * 20 - 40,
  })), [])
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: '+=150%', scrub: 0.7, pin: root.querySelector('.sk-pin') } })
    tl.fromTo(root.querySelector('.sk-block'), { rotateY: -38, rotateX: 18, skewY: -8, scale: 0.85 }, { rotateY: 0, rotateX: 0, skewY: 0, scale: 1, ease: 'power2.out' }, 0)
      .fromTo(root.querySelectorAll('.sk-line b'), { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', stagger: 0.05, ease: 'none' }, 0)
    root.querySelectorAll('.sk-dot').forEach((d) => {
      gsap.to(d, { y: +d.dataset.d * 6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })
  return (
    <section className="skew" ref={ref} aria-label="What we do">
      <div className="sk-pin">
        <div className="sk-dots" aria-hidden="true">
          {dots.map((d, i) => <span key={i} className="sk-dot" data-d={d.d} style={{ left: `${d.l}%`, top: `${d.t}%`, width: d.s, height: d.s, background: d.c }} />)}
        </div>
        <div className="sk-stage">
          <ul className="sk-block">
            {LINES.map(([a, b]) => <li className="sk-line" key={b}><span>{a}</span> <b>{b}</b></li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
