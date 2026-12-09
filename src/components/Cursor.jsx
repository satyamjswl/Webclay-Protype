import React, { useEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/motion.js'

const LABELS = { play: 'Play', view: 'View', drag: 'Drag', explore: 'Explore' }

export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null)
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('has-cursor')
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.08 }), yd = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' }), yr = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e) => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY) }
    const over = (e) => {
      const t = e.target.closest('[data-cursor]')
      const mode = t ? t.getAttribute('data-cursor') : ''
      const r = ring.current
      r.className = 'cur-ring' + (mode ? ` is-${mode in LABELS ? 'label' : mode}` : '') + (mode === 'play' ? ' is-play' : '')
      label.current.textContent = LABELS[mode] || ''
      dot.current.style.opacity = mode in LABELS ? 0 : 1
    }
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 })
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 })
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    document.documentElement.addEventListener('pointerenter', enter)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
    }
  }, [])
  return (
    <>
      <div className="cur-dot" ref={dot} aria-hidden="true" />
      <div className="cur-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
    </>
  )
}
