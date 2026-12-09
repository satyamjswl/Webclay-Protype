import React, { useEffect, useRef } from 'react'
import { gsap, useGsap, reduced } from '../lib/motion.js'
import { Btn, Eyebrow, SplitWords } from './ui.jsx'

const TAGS = ['Website design', 'Web development', 'Logo & branding', 'UI / UX design', 'Social media design', 'Video production']

export default function Hero({ ready }) {
  const ref = useRef(null)
  const pupil = useRef(null)

  // Mouse-follow: floating spheres (parallax) + the badge "eye" pupil
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return
    const root = ref.current
    const items = [...root.querySelectorAll('[data-depth]')].map((el) => ({
      d: +el.dataset.depth, x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' }),
    }))
    const px = gsap.quickTo(pupil.current, 'x', { duration: 0.5 }), py = gsap.quickTo(pupil.current, 'y', { duration: 0.5 })
    const move = (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5
      items.forEach((it) => { it.x(nx * it.d); it.y(ny * it.d) })
      const r = pupil.current.parentElement.getBoundingClientRect()
      const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2))
      px(Math.cos(a) * 9); py(Math.sin(a) * 6)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  // Content drifts up and fades as the reel takes over
  useGsap(ref, (root) => {
    gsap.to(root.querySelector('.hero-in'), {
      yPercent: -18, opacity: 0.2, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section id="home" className={`hero ${ready ? 'is-in' : ''}`} ref={ref} aria-labelledby="hero-h">
      <div className="hero-bg" aria-hidden="true">
        <span className="sph sph--red" data-depth="40" />
        <span className="sph sph--blue" data-depth="-60" />
        <span className="sph sph--glass" data-depth="80" />
        <span className="sph sph--sm" data-depth="-30" />
      </div>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <div className="rv" style={{ '--d': '0.1s' }}><Eyebrow>Website design, branding &amp; UI/UX agency</Eyebrow></div>
          <h1 id="hero-h" className="hero-h">
            <SplitWords parts={['We craft your vision into', { t: 'digital experiences', tag: 'em' }, 'that', { t: 'move', tag: 'u' }, 'businesses forward.']} />
          </h1>
          <div className="hero-row">
            <p className="hero-sub rv" style={{ '--d': '0.7s' }}>
              webclay is a digital creative agency in India. We design and develop responsive websites, logos and brand identities, UI/UX and social media creatives that help startups and growing businesses get found, build trust and win more customers.
            </p>
            <div className="hero-ctas rv" style={{ '--d': '0.85s' }}>
              <Btn href="#work">Explore Our Work</Btn>
              <Btn href="#contact" variant="ghost" icon="ur">Let's Talk</Btn>
            </div>
          </div>
          <ul className="hero-tags rv" style={{ '--d': '1s' }} aria-label="What we do">
            {TAGS.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>

        <a href="#reel" className="badge rv" style={{ '--d': '0.9s' }} aria-label="Scroll down to explore" data-cursor="hov">
          <svg className="badge-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
            <text><textPath href="#circ" startOffset="0" textLength="484" lengthAdjust="spacing">SCROLL DOWN TO EXPLORE • SCROLL DOWN TO EXPLORE •</textPath></text>
          </svg>
          <span className="badge-eye" aria-hidden="true"><span className="badge-iris"><span className="badge-pupil" ref={pupil} /></span></span>
        </a>

        <a href="#services" className="hero-chip rv" style={{ '--d': '1.1s' }}>Our capabilities <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}
