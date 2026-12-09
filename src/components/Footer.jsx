import React, { useRef } from 'react'
import { gsap, useGsap, scrollToTarget } from '../lib/motion.js'
import { SITE, SERVICES } from '../data/config.js'
import { Logo } from './ui.jsx'
import { NAV } from './Header.jsx'

export default function Footer() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll('.ft-giant span'), {
      yPercent: 100, stagger: 0.05, ease: 'power3.out', duration: 1.1,
      scrollTrigger: { trigger: root.querySelector('.ft-giant'), start: 'top 95%' },
    })
  })
  return (
    <footer className="ft" ref={ref} data-header="dark">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-brand">
            <Logo light className="ft-logo" />
            <p>webclay is a digital creative agency in India for website design and development, logo and branding, UI/UX design, social media design and video production, helping businesses stand out online and grow.</p>
            <p className="ft-stmt">Made with intent. <span>Built for what's next.</span></p>
          </div>
          <div className="ft-col"><h4>Navigate</h4><ul>{NAV.map(([t, h]) => <li key={h}><a href={h}>{t}</a></li>)}</ul></div>
          <div className="ft-col"><h4>Services</h4><ul>{SERVICES.map(([t]) => <li key={t}><a href="#services">{t}</a></li>)}</ul></div>
          <div className="ft-col">
            <h4>Say hello</h4>
            {SITE.email ? <a className="ft-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a> : <><span className="ft-mail">hello@yourdomain.com</span><span className="pend">Placeholder - set SITE.email</span></>}
            <h4 className="mt">Visit us</h4>
            <a className="ft-addr" href="https://www.google.com/maps/search/?api=1&query=C76+Block+C+Sector+63+Noida" target="_blank" rel="noopener noreferrer" aria-label="Our office: C76, Block C, Noida Sector 63 (opens in Maps)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h7A1.5 1.5 0 0 1 14 5.5V21" /><path d="M14 10h4.5A1.5 1.5 0 0 1 20 11.5V21" /><path d="M2.5 21h19" /><path d="M7.5 8h3M7.5 12h3M7.5 16h3M16.5 14h.01M16.5 17.5h.01" /></svg>
              <span>C76, Block C,<br />Noida Sector 63</span>
            </a>
            <h4 className="mt">Follow</h4>
            <ul>{SITE.socials.map((s) => <li key={s.name}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} ↗</a> : <span className="pend">{s.name} - link pending</span>}</li>)}</ul>
          </div>
        </div>
        <div className="ft-giant" aria-hidden="true">{'webclay'.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
        <div className="ft-bot">
          <span>© {new Date().getFullYear()} webclay. All rights reserved.</span>
          <span className="ft-credit">A creative venture by <b>Satyam</b> <span className="heart" role="img" aria-label="love">❤️</span></span>
          <button className="totop" onClick={() => scrollToTarget(0)}>Back to top <i aria-hidden="true">↑</i></button>
        </div>
      </div>
    </footer>
  )
}
