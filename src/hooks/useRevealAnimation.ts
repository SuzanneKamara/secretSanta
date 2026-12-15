import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export function useRevealAnimation(revealKey: number) {
  const cardRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const card = cardRef.current

    if (!card) {
      return
    }

    const media = gsap.matchMedia(card)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        card,
        { autoAlpha: 0, rotateY: 72, scale: 0.94 },
        {
          autoAlpha: 1,
          rotateY: 0,
          scale: 1,
          duration: 0.72,
          ease: 'back.out(1.15)',
          transformPerspective: 1100,
        },
      )
    })

    return () => media.revert()
  }, [revealKey])

  return cardRef
}
