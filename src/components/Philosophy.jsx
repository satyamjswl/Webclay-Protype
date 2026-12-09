import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { Eyebrow, Mark } from './ui.jsx'

/** Brand statement: a loose loop line draws across the screen while the words light up -
    our take on QClay's "safe space" moment, signed with the webclay mark. */
export default function Philosophy() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: '+=130%', scrub: 0.6, pin: root.querySelector('.ph-pin') } })
    root.querySelectorAll('.ph-line').forEach((p) => {
      const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l })
      tl.to(p, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
    })
    tl.fromTo(root.querySelectorAll('.ph-w'), { opacity: 0.15 }, { opacity: 1, stagger: 0.05, duration: 0.4 }, 0.1)
      .fromTo(root.querySelector('.ph-mark'), { scale: 0.4, rotate: -40, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, ease: 'back.out(1.6)', duration: 0.35 }, 0.55)
      .fromTo(root.querySelector('.ph-sub'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.7)
  })
  const a = 'We don’t just make things look better.'.split(' ')
  const b = 'We make ideas work better.'.split(' ')
  return (
    <section className="phil" ref={ref} data-header="dark" aria-labelledby="ph-h">
      <div className="ph-pin">
        <svg className="ph-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path className="ph-line" d="M-40 760 C 220 720, 360 480, 260 400 C 140 300, 60 520, 260 560 C 560 620, 860 220, 1100 180 C 1300 150, 1420 260, 1500 200" />
          <path className="ph-line is-red" d="M-60 140 C 200 220, 420 120, 600 260 C 760 380, 640 520, 760 600 C 900 700, 1200 640, 1500 820" />
        </svg>
        <div className="wrap ph-in">
          <Eyebrow light>The webclay philosophy</Eyebrow>
          <h2 id="ph-h">
            {a.map((w, i) => <span key={'a' + i} className="ph-w">{w} </span>)}
            <br />
            {b.map((w, i) => <span key={'b' + i} className="ph-w is-red">{w} </span>)}
          </h2>
          <div className="ph-sub">
            <p>Every business has something worth telling. We help bring that story to life through thoughtful design, meaningful digital experiences and creative technology.</p>
            <div className="ph-sign"><Mark size={64} className="ph-mark" /><span>webclay<small>Strategy · Design · Technology</small></span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
