import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { Eyebrow } from './ui.jsx'
import { SCENES } from './AboutScenes.jsx'

const CARDS = [
  { bg: '#EAF0FF', blob: 'blue', t: 'We help businesses shine online', p: 'Strategy, design and technology working together, so your brand looks as good as the business behind it.' },
  { bg: '#FDECEC', blob: 'red', t: 'We turn research into solutions', p: 'A complete process from discovery and positioning to identity, interface, build and launch.' },
  { bg: '#F5F5F2', blob: 'mix', t: 'Creative, but always strategic', p: 'Every decision is tied to a business goal: clarity, trust, conversion and growth.' },
  { bg: '#101014', blob: 'dark', dark: true, t: 'Built for what’s next', p: 'Fast, accessible, responsive experiences designed to grow with you after launch.' },
]

function Scene({ kind, i }) {
  // Each card has its own animated scene: clay stones + glass balls, a lab, a bullseye, a rocket in clouds
  const Art = SCENES[i]
  return <div className={`pill pill--${kind}`} aria-hidden="true"><Art /></div>
}

/** Pinned section: cards travel horizontally while you scroll vertically (desktop).
    On touch / small screens it becomes a native swipeable row. */
export default function About() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 901px)', () => {
      const track = root.querySelector('.ab-track')
      const dist = () => track.scrollWidth - track.parentElement.clientWidth + 40
      const tween = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: () => '+=' + dist(), scrub: 0.8, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      root.querySelectorAll('.ab-card').forEach((c) => {
        gsap.fromTo(c.querySelector('.pill'), { scale: 0.85, rotate: -4 }, {
          scale: 1, rotate: 0, ease: 'none',
          scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left right', end: 'center center', scrub: true },
        })
      })
    })
  })
  return (
    <section id="about" className="about" ref={ref} aria-labelledby="ab-h">
      <div className="ab-head wrap">
        <Eyebrow>About the studio</Eyebrow>
        <h2 id="ab-h" className="ab-title">What about<br /><span>webclay?</span></h2>
      </div>
      <div className="ab-view">
        <div className="ab-track">
          {CARDS.map((c, i) => (
            <article key={i} className={`ab-card ${c.dark ? 'is-dark' : ''}`} style={{ background: c.bg }} data-cursor="drag">
              <svg className="ab-lines" viewBox="0 0 600 400" aria-hidden="true"><circle cx="80" cy="40" r="220" /><circle cx="520" cy="380" r="180" /></svg>
              <Scene kind={c.blob} i={i} />
              <h3>{c.t}</h3>
              <p>{c.p}</p>
              <span className="ab-n">0{i + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
