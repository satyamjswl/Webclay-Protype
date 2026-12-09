import React, { useEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../lib/motion.js'
import { Mark } from './ui.jsx'

export default function Loader({ onDone }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (reduced()) { setGone(true); onDone(); return }
    document.documentElement.style.overflow = 'hidden'
    const o = { v: 0 }
    const tl = gsap.timeline({
      onComplete: () => { document.documentElement.style.overflow = ''; setGone(true) },
    })
    tl.to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => setN(Math.round(o.v)) })
      .to(ref.current.querySelectorAll('.ld-row > *'), { yPercent: -110, stagger: 0.05, duration: 0.5, ease: 'power3.in' }, '+=0.1')
      .add(() => onDone(), '-=0.1')
      .to(ref.current.querySelectorAll('.ld-panel'), { yPercent: -100, stagger: 0.07, duration: 0.9, ease: 'expo.inOut' }, '-=0.15')
    return () => tl.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (gone) return null
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="ld-panel ld-red" />
      <div className="ld-panel ld-dark">
        <div className="ld-row"><Mark size={46} /><span className="ld-word">webclay</span></div>
        <div className="ld-row ld-count"><span>{String(n).padStart(3, '0')}</span></div>
      </div>
    </div>
  )
}
