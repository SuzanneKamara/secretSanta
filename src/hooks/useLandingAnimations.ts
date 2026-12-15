import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export function useLandingAnimations() {
  const pageRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const page = pageRef.current

    if (!page) {
      return
    }

    const media = gsap.matchMedia(page)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.landing-date', {
        autoAlpha: 0,
        y: -12,
        duration: 0.5,
        delay: 0.1,
        ease: 'power2.out',
      })
      gsap.from('.ornament-thread', {
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
      gsap.from('.glass-orb', {
        autoAlpha: 0,
        scale: 0.88,
        duration: 0.8,
        delay: 0.1,
        ease: 'power2.out',
      })
      gsap.from('.landing-copy > *', {
        autoAlpha: 0,
        y: 22,
        duration: 0.65,
        stagger: 0.12,
        delay: 0.25,
        ease: 'power2.out',
      })
      gsap.from('.steps-card', {
        autoAlpha: 0,
        y: 20,
        duration: 0.6,
        delay: 0.6,
        ease: 'power2.out',
      })
      gsap.from('.step-row', {
        autoAlpha: 0,
        x: -12,
        duration: 0.45,
        stagger: 0.12,
        delay: 0.68,
        ease: 'power2.out',
      })
    })

    return () => media.revert()
  }, [])

  return pageRef
}
