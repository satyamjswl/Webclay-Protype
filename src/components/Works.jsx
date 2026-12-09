import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { PROJECTS } from '../data/config.js'
import { ART } from '../data/art.js'
import { Eyebrow, Btn, ArrowUR, Placeholder } from './ui.jsx'

/** Selected works - cards stack on top of each other as you scroll:
    the incoming card tilts up into place while the previous one sinks back. */
export default function Works() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    const items = [...root.querySelectorAll('.wk-item')]
    items.forEach((item, i) => {
      const card = item.querySelector('.wk-card')
      gsap.fromTo(card, { rotateX: 18, y: 120, opacity: 0.4 }, {
        rotateX: 0, y: 0, opacity: 1, ease: 'power2.out',
        scrollTrigger: { trigger: item, start: 'top bottom', end: 'top 30%', scrub: 0.6 },
      })
      const next = items[i + 1]
      if (next) {
        gsap.to(card, {
          scale: 0.9, filter: 'brightness(0.65)', ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true },
        })
      }
    })
    gsap.utils.toArray(root.querySelectorAll('.wk-art')).forEach((a) =>
      gsap.fromTo(a.firstElementChild, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: a, scrub: true } }))
  })

  return (
    <section id="work" className="works" ref={ref} aria-labelledby="wk-h">
      <div className="ruler" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i}>{12 - i}</span>)}</div>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>Selected works</Eyebrow>
            <h2 id="wk-h" className="h2 rise">Good ideas deserve a great digital presence.</h2>
          </div>
          <p className="lead rise">A collection of ideas transformed into brands, websites and experiences.</p>
        </div>
        <div className="wk-list">
          {PROJECTS.map((p, i) => (
            <div className="wk-item" key={i} style={{ '--i': i }}>
              <article className="wk-card" style={{ background: p.tone, color: p.ink }}>
                <div className="wk-info">
                  <div className="wk-top"><span className="wk-num">0{i + 1}</span><span className="wk-cat">{p.category}</span></div>
                  <div>
                    <h3>{p.name}</h3>
                    <p className="wk-client">{p.client}</p>
                    <p className="wk-desc">{p.desc}</p>
                  </div>
                  <div className="wk-acts">
                    {p.url
                      ? <a className="wk-link" href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="hov">Visit project <ArrowUR /></a>
                      : <span className="wk-soon">Live link coming soon</span>}
                    {p.caseStudy && <a className="wk-link is-ghost" href={p.caseStudy} target="_blank" rel="noopener noreferrer" data-cursor="hov">Case study <ArrowUR /></a>}
                  </div>
                </div>
                <div className="wk-art" data-cursor="view">
                  {p.image
                    ? <img src={p.image} alt={`${p.name} preview`} loading="lazy" />
                    : <div dangerouslySetInnerHTML={{ __html: ART[p.art] || ART.web }} />}
                </div>
              </article>
            </div>
          ))}
        </div>
        <div className="wk-foot">
          <Placeholder>Sample layouts - replace with real projects in src/data/config.js</Placeholder>
          <Btn href="#contact" variant="dark">Start your project</Btn>
        </div>
      </div>
    </section>
  )
}
