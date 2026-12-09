import React, { useEffect, useState } from 'react'
import { FAQS } from '../data/config.js'
import { Eyebrow, Btn } from './ui.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)
  // FAQPage structured data so search engines can show these answers as rich results
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
    document.head.appendChild(el)
    return () => el.remove()
  }, [])
  return (
    <section id="faq" className="faq" aria-labelledby="fq-h">
      <div className="wrap faq-in">
        <div className="faq-l">
          <div className="faq-stick">
            <Eyebrow>FAQs</Eyebrow>
            <h2 id="fq-h" className="h2 rise">Questions before we get started?</h2>
            <p className="lead">If yours isn't here, ask us directly. We're happy to talk it through.</p>
            <Btn href="#contact" variant="dark">Ask a question</Btn>
          </div>
        </div>
        <div className="faq-r">
          {FAQS.map(([q, a], i) => {
            const on = open === i
            return (
              <div className={`qa ${on ? 'is-open' : ''}`} key={q}>
                <h3>
                  <button id={`qb${i}`} aria-expanded={on} aria-controls={`qa${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    <span className="qa-n">{String(i + 1).padStart(2, '0')}</span>{q}<span className="pm" aria-hidden="true" />
                  </button>
                </h3>
                <div className="qa-a" id={`qa${i}`} role="region" aria-labelledby={`qb${i}`}><div><p>{a}</p></div></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
