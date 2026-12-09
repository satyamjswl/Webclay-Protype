import React, { useEffect, useRef, useState } from 'react'
import { TESTIMONIALS } from '../data/config.js'
import { Eyebrow, Placeholder } from './ui.jsx'

const TEMPLATES = [
  { template: true, quote: 'Your client’s words go here. Add real feedback, with permission, in src/data/config.js.', name: 'Client name', company: 'Company name' },
  { template: true, quote: 'Each card supports a photo or logo, name, company, feedback and an optional project link.', name: 'Client name', company: 'Company name' },
  { template: true, quote: 'Only publish genuine testimonials. These template cards disappear once real ones are added.', name: 'Client name', company: 'Company name' },
]

export default function Testimonials() {
  const list = TESTIMONIALS.length ? TESTIMONIALS : TEMPLATES
  const sc = useRef(null)
  const [idx, setIdx] = useState(0)
  const [edges, setEdges] = useState([true, false])

  const cards = () => [...sc.current.children]
  const go = (i) => {
    const c = cards(); i = Math.max(0, Math.min(c.length - 1, i))
    sc.current.scrollTo({ left: c[i].offsetLeft - sc.current.offsetLeft, behavior: 'smooth' })
  }
  useEffect(() => {
    const el = sc.current
    const upd = () => {
      const c = cards(); let best = 0, bd = 1e9
      c.forEach((x, i) => { const d = Math.abs(x.offsetLeft - el.offsetLeft - el.scrollLeft); if (d < bd) { bd = d; best = i } })
      setIdx(best); setEdges([el.scrollLeft <= 4, el.scrollLeft >= el.scrollWidth - el.clientWidth - 4])
    }
    upd(); el.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd)
    // drag to scroll with the mouse
    let down = false, sx = 0, sl = 0
    const pd = (e) => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = el.scrollLeft; el.classList.add('is-drag') }
    const pm = (e) => { if (down) el.scrollLeft = sl - (e.clientX - sx) }
    const pu = () => { if (!down) return; down = false; el.classList.remove('is-drag'); upd() }
    el.addEventListener('pointerdown', pd); window.addEventListener('pointermove', pm); window.addEventListener('pointerup', pu)
    return () => { el.removeEventListener('scroll', upd); window.removeEventListener('resize', upd); el.removeEventListener('pointerdown', pd); window.removeEventListener('pointermove', pm); window.removeEventListener('pointerup', pu) }
  }, [])

  return (
    <section className="tst" aria-labelledby="ts-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>Client testimonials</Eyebrow>
            <h2 id="ts-h" className="h2 rise">Don't just take our word for it.</h2>
          </div>
          <div className="tst-nav">
            <button className="arw" onClick={() => go(idx - 1)} disabled={edges[0]} aria-label="Previous testimonial">←</button>
            <button className="arw" onClick={() => go(idx + 1)} disabled={edges[1]} aria-label="Next testimonial">→</button>
          </div>
        </div>
        <div className="tst-row" ref={sc} tabIndex={0} aria-label="Testimonials" data-cursor="drag"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1) } }}>
          {list.map((t, i) => (
            <article className={`tc tc--${i % 3}`} key={i}>
              <div className="tc-top">
                {t.brand ? <span className="tc-brand"><i>{String(i + 1).padStart(2, '0')}.</i> {t.brand}</span> : <span />}
                <span className="tc-q" aria-hidden="true">”</span>
              </div>
              <blockquote>{t.quote}</blockquote>
              <div className="tc-who">
                <span className="tc-av">{t.photo ? <img src={t.photo} alt="" loading="lazy" /> : (t.name || '?').trim()[0]}</span>
                <span><b>{t.name}</b><small>{t.company}</small></span>
                {t.link ? <a className="tc-link" href={t.link} target="_blank" rel="noopener noreferrer">View project ↗</a> : t.template && <Placeholder>Template</Placeholder>}
              </div>
            </article>
          ))}
        </div>
        <div className="dots">{list.map((_, i) => <button key={i} className={i === idx ? 'is-on' : ''} onClick={() => go(i)} aria-label={`Go to testimonial ${i + 1}`} />)}</div>
      </div>
    </section>
  )
}
