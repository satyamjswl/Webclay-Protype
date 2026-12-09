import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { Mark } from './ui.jsx'

/** QClay-style showreel: a rounded window that expands to full-bleed as you scroll,
    with a layered composition inside that parallaxes and a "Play / Explore" cursor. */
export default function Reel() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    const frame = root.querySelector('.reel-frame')
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: '+=140%', scrub: 0.6, pin: root.querySelector('.reel-pin') } })
    tl.fromTo(frame, { clipPath: 'inset(22% 26% 22% 26% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut' })
      .fromTo(root.querySelector('.reel-scene'), { scale: 1.35 }, { scale: 1, ease: 'power2.inOut' }, 0)
      .fromTo(root.querySelectorAll('[data-z]'), { y: (i, el) => +el.dataset.z * 6 }, { y: 0, ease: 'power2.out' }, 0)
      .fromTo(root.querySelector('.reel-cap'), { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0.55)
  })
  return (
    <section id="reel" className="reel" ref={ref} aria-label="Studio reel">
      <div className="reel-pin">
        <a href="#work" className="reel-frame" data-cursor="explore" aria-label="Explore our work">
          <div className="reel-scene" aria-hidden="true">
            <span className="rs-sph rs-red" data-z="20" />
            <span className="rs-sph rs-blue" data-z="-30" />
            <span className="rs-sph rs-glass" data-z="40" />
            <span className="rs-sph rs-glass2" data-z="-15" />
            <div className="rs-browser" data-z="12">
              <div className="rs-chrome"><i /><i /><i /><span /></div>
              <div className="rs-site">
                <div className="rs-hero"><b>Make your <em>mark</em> online.</b><small>Start a project →</small><span className="rs-orb" /></div>
                <div className="rs-tiles"><i /><i /><i /></div>
              </div>
            </div>
            <div className="rs-phone" data-z="-24">
              <div className="rs-screen">
                <div className="rs-top"><Mark size={22} /><span>webclay</span></div>
                <b>Brand<br />dashboard</b>
                <div className="rs-card" /><div className="rs-row"><i /><i /></div>
                <div className="rs-cta">Let's talk ↗</div>
              </div>
            </div>
            <div className="rs-bcard" data-z="30"><Mark size={26} fg="#E10613" bg="#fff" /><span>webclay</span><small>STRATEGY · DESIGN · TECHNOLOGY</small></div>
            <div className="rs-type" data-z="-10"><small>Space Grotesk</small><b>A<em>a</em></b></div>
          </div>
          <div className="reel-cap"><span>Studio reel</span><b>Strategy, design and technology - in motion.</b></div>
        </a>
      </div>
    </section>
  )
}
