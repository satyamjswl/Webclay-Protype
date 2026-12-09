import React, { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion.js'
import { SERVICES } from '../data/config.js'
import { Eyebrow, ArrowR } from './ui.jsx'

/* Sand-clay icons. Every shape is a puffy "clay" piece: gradient body + fine sand grain (filter) + soft light on the top-left.
   Gradients and the grain filter live once in <ClayDefs/>, shared by all six icons. */
function ClayDefs() {
  const g = (id, a, b, c) => <radialGradient id={id} cx=".3" cy=".22" r=".95"><stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {g('sc-a', '#fdf3df', '#efd5a8', '#cfa56d')}
        {g('sc-m', '#f4dfb8', '#dcb98b', '#b58a57')}
        {g('sc-t', '#f4a08a', '#d45a40', '#9a3220')}
        <linearGradient id="sc-dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a67b49" /><stop offset="1" stopColor="#d6b280" /></linearGradient>
        <linearGradient id="sc-hi" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset=".45" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <filter id="sc-grain" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="7" result="n1" />
          <feColorMatrix in="n1" type="matrix" values="0 0 0 0 .38  0 0 0 0 .25  0 0 0 0 .1  1.5 0 0 0 -.68" result="dk" />
          <feComposite in="dk" in2="SourceGraphic" operator="in" result="dk2" />
          <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3" seed="19" result="n2" />
          <feColorMatrix in="n2" type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .9  1.4 0 0 0 -.7" result="lt" />
          <feComposite in="lt" in2="SourceGraphic" operator="in" result="lt2" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="dk2" /><feMergeNode in="lt2" /></feMerge>
        </filter>
      </defs>
    </svg>
  )
}

/** One clay piece. `round` > 0 thickens the outline with the same clay so sharp paths turn soft and puffy. */
function Puff({ as: T = 'rect', tone = 'a', round = 0, ...p }) {
  const fill = `url(#sc-${tone})`
  const soft = round ? { stroke: fill, strokeWidth: round, strokeLinejoin: 'round' } : {}
  return (
    <>
      <T {...p} {...soft} fill={fill} filter="url(#sc-grain)" />
      {tone !== 'dk' && <T {...p} {...(round ? { stroke: 'url(#sc-hi)', strokeWidth: round, strokeLinejoin: 'round' } : {})} fill="url(#sc-hi)" />}
    </>
  )
}
const R = (p) => <Puff as="rect" {...p} />
const C = (p) => <Puff as="circle" {...p} />
const P = (p) => <Puff as="path" {...p} />

const ICONS = [
  /* 1 website: browser window */
  <><R x="5" y="9" width="54" height="46" rx="12" /><R x="11" y="23" width="42" height="26" rx="7" tone="dk" /><C cx="15" cy="16" r="2.6" tone="t" /><C cx="22.5" cy="16" r="2.6" tone="m" /><C cx="30" cy="16" r="2.6" tone="m" /><C cx="23" cy="35" r="6" tone="t" /><R x="33" y="30" width="15" height="6" rx="3" /><R x="33" y="39" width="10" height="6" rx="3" tone="m" /></>,
  /* 2 logo & brand: overlapping brand shapes */
  <><C cx="24" cy="23" r="15" /><R x="29" y="27" width="27" height="27" rx="9" tone="t" /><P d="M12 53 L23 35 L34 53Z" tone="m" round="7" /></>,
  /* 3 UI/UX: phone */
  <><R x="17" y="4" width="30" height="56" rx="11" /><R x="22" y="10" width="20" height="44" rx="6" tone="dk" /><R x="25.5" y="14" width="13" height="5" rx="2.5" /><R x="25.5" y="22" width="13" height="11" rx="4" tone="m" /><C cx="32" cy="43" r="5.5" tone="t" /><C cx="53" cy="13" r="6.5" tone="t" /></>,
  /* 4 social: chat bubble + heart */
  <><R x="4" y="8" width="46" height="34" rx="14" /><P d="M13 40 L12 54 L27 41Z" round="6" /><C cx="16" cy="25" r="3" tone="dk" /><C cx="27" cy="25" r="3" tone="dk" /><C cx="38" cy="25" r="3" tone="dk" /><P d="M0 -2 C-3 -9 -13 -6 -10 2 C-8 6 -3 9 0 12 C3 9 8 6 10 2 C13 -6 3 -9 0 -2Z" tone="t" round="2" transform="translate(48 44) scale(1.15)" /></>,
  /* 5 video: screen + play */
  <><R x="4" y="13" width="44" height="38" rx="12" /><P d="M47 27 L59 19 V45 L47 37Z" tone="m" round="5" /><P d="M25 25 L37 32 L25 39Z" tone="t" round="6" /></>,
  /* 6 strategy: compass */
  <><C cx="32" cy="32" r="27" /><C cx="32" cy="32" r="19" tone="dk" /><g transform="rotate(38 32 32)"><P d="M26 32 L32 14 L38 32Z" tone="t" round="3" /><P d="M26 32 L32 50 L38 32Z" round="3" /></g><C cx="32" cy="32" r="3.4" tone="m" /></>,
]

/** Service cards with 3D tilt + light glare that follows the pointer. */
function TiltCard({ children, className }) {
  const onMove = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    gsap.to(el, { rotateY: (x - 0.5) * 12, rotateX: (0.5 - y) * 12, duration: 0.5, ease: 'power3' })
    el.style.setProperty('--gx', `${x * 100}%`); el.style.setProperty('--gy', `${y * 100}%`)
  }
  const onLeave = (e) => gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1,0.5)' })
  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return <article className={className} onPointerMove={fine ? onMove : undefined} onPointerLeave={fine ? onLeave : undefined}>{children}</article>
}

export default function Capabilities() {
  const ref = useRef(null)
  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll('.cap'), {
      y: 80, opacity: 0, rotateX: -20, stagger: { each: 0.08, grid: 'auto' }, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: root.querySelector('.caps-grid'), start: 'top 80%' },
    })
  })
  return (
    <section id="services" className="caps" ref={ref} aria-labelledby="cp-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Eyebrow>Our capabilities</Eyebrow>
            <h2 id="cp-h" className="h2 rise">Website design, branding and UI/UX services to help your business stand out.</h2>
          </div>
          <p className="lead rise">Six digital services under one roof, so your website, logo, social media and video all move in the same direction.</p>
        </div>
        <ClayDefs />
        <div className="caps-grid">
          {SERVICES.map(([t, d], i) => (
            <TiltCard key={t} className={`cap ${i === 3 ? 'is-dark' : ''} ${i === 1 ? 'is-blue' : ''}`}>
              <span className="cap-glare" aria-hidden="true" />
              <div className="cap-top"><span className="cap-n">0{i + 1}</span><span className="cap-go" aria-hidden="true"><ArrowR /></span></div>
              <svg className="cap-ic" viewBox="0 0 64 64" aria-hidden="true">{ICONS[i]}</svg>
              <h3>{t}</h3>
              <p>{d}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
