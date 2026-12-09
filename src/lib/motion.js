import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useLayoutEffect, useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/** Run GSAP code scoped to a ref; reverted on unmount. Skipped when reduced motion is on. */
export function useGsap(ref, fn, deps = []) {
  useIso(() => {
    if (!ref.current) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => fn(ref.current), ref)
      return () => ctx.revert()
    })
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

let lenis = null
export function initSmoothScroll() {
  if (reduced()) return () => {}
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis && lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
}

/** Smooth-scroll to a selector / element / number. */
export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (lenis) lenis.scrollTo(el ?? target, { offset: 0, duration: 1.4, ...opts })
  else if (el && el.scrollIntoView) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
  else window.scrollTo({ top: typeof target === 'number' ? target : 0, behavior: reduced() ? 'auto' : 'smooth' })
}

export function lockScroll(lock) {
  if (lenis) lock ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}
