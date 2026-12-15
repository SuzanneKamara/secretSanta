import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export function useParticipantPageAnimations() {
  const pageRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const page = pageRef.current

    if (!page) {
      return
    }

    const media = gsap.matchMedia(page)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.participant-header', {
        autoAlpha: 0,
        y: -12,
        duration: 0.4,
        ease: 'power2.out',
      })
      gsap.from('.participant-title', {
        autoAlpha: 0,
        y: 18,
        duration: 0.55,
        delay: 0.12,
        ease: 'power2.out',
      })
      gsap.from('.participant-form', {
        autoAlpha: 0,
        y: 16,
        duration: 0.45,
        delay: 0.24,
        ease: 'power2.out',
      })
      gsap.from('.participant-list', {
        autoAlpha: 0,
        y: 14,
        duration: 0.4,
        delay: 0.32,
        ease: 'power2.out',
      })
      gsap.from('.participant-footer', {
        autoAlpha: 0,
        y: 14,
        duration: 0.4,
        delay: 0.4,
        ease: 'power2.out',
      })
    })

    return () => media.revert()
  }, [])

  return pageRef
}
