import React, { useEffect, useState } from 'react'
import { initSmoothScroll, scrollToTarget, ScrollTrigger, gsap } from './lib/motion.js'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Reel from './components/Reel.jsx'
import Clients from './components/Clients.jsx'
import About from './components/About.jsx'
import KineticType from './components/KineticType.jsx'
import Works from './components/Works.jsx'
import Capabilities from './components/Capabilities.jsx'
import Process from './components/Process.jsx'
import Stats from './components/Stats.jsx'
import SkewList from './components/SkewList.jsx'
import Showcase from './components/Showcase.jsx'
import Testimonials from './components/Testimonials.jsx'
import Philosophy from './components/Philosophy.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { SITE } from './data/config.js'

const waLink = `https://wa.me/${SITE.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(SITE.whatsappMsg)}`

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const stop = initSmoothScroll()
    // Smooth anchor scrolling for every in-page link
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      if (id.length < 2) return
      const el = document.querySelector(id)
      if (!el) return
      e.preventDefault()
      scrollToTarget(el)
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', onClick)
    // Generic reveal for headings/leads marked .rise
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('.rise', { opacity: 0, y: 60 })
      ScrollTrigger.batch('.rise', {
        start: 'top 90%', once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, stagger: 0.1, duration: 1.1, ease: 'power3.out' }),
      })
    })
    // Floating "Book a call" steps aside once the contact form is on screen
    const fb = document.querySelector('.float-dock')
    const fbt = ScrollTrigger.create({ trigger: '#contact', start: 'top 80%', onEnter: () => fb?.classList.add('is-off'), onLeaveBack: () => fb?.classList.remove('is-off') })
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => { stop(); mm.revert(); fbt.kill(); document.removeEventListener('click', onClick); window.removeEventListener('load', onLoad) }
  }, [])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main" className={ready ? 'is-ready' : ''}>
        <Hero ready={ready} />
        <Reel />
        <Clients />
        <About />
        <KineticType />
        <Works />
        <Capabilities />
        <Process />
        <Stats />
        <SkewList />
        <Showcase />
        <Testimonials />
        <Philosophy />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <div className="float-dock">
        <a href={waLink} className="float-wa" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" data-cursor="hov">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
        </a>
        <a href="#contact" className="float-book" data-cursor="hov">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2.5" y="3.5" width="11" height="10" rx="2"/><path d="M2.5 7h11M5.5 2v3M10.5 2v3"/></svg>
          Book a call
        </a>
      </div>
    </>
  )
}
