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
      const threadPath = page.querySelector<SVGPathElement>('.ornament-thread path')

      if (threadPath) {
        const pathLength = threadPath.getTotalLength()

        gsap.fromTo(
          threadPath,
          {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
          },
          {
            strokeDashoffset: 0,
            duration: 1.8,
            ease: 'power1.inOut',
          },
        )
      }

      gsap.from('.ornament-thread', {
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.out',
      })
      const orb = page.querySelector<HTMLElement>('.glass-orb')

      if (orb) {
        const bounds = orb.getBoundingClientRect()
        const centerX = bounds.left + bounds.width / 2
        const centerY = bounds.top + bounds.height / 2
        const edgePadding = 16
        const viewportWidth = window.innerWidth
        const viewportHeight = window.innerHeight
        const cornerPosition = (
          horizontal: 'left' | 'right',
          vertical: 'top' | 'middle' | 'bottom',
          scale: number,
        ) => {
          const halfWidth = (bounds.width * scale) / 2
          const halfHeight = (bounds.height * scale) / 2
          const targetX =
            horizontal === 'left'
              ? Math.min(edgePadding + halfWidth, viewportWidth / 2)
              : Math.max(viewportWidth - edgePadding - halfWidth, viewportWidth / 2)
          const targetY =
            vertical === 'top'
              ? Math.min(edgePadding + halfHeight, viewportHeight / 2)
              : vertical === 'middle'
                ? viewportHeight / 2
                : Math.max(viewportHeight - edgePadding - halfHeight, viewportHeight / 2)

          return { x: targetX - centerX, y: targetY - centerY, scale }
        }

        const orbTimeline = gsap.timeline()

        orbTimeline.fromTo(
          orb,
          {
            autoAlpha: 0,
            x: 0,
            y: 28,
            rotation: -12,
            scale: 0.5,
            filter: 'brightness(0.7)',
          },
          {
            ...cornerPosition('right', 'bottom', 0.65),
            autoAlpha: 1,
            rotation: 8,
            filter: 'brightness(0.84)',
            duration: 0.3,
            ease: 'back.out(1.35)',
          },
        )
        orbTimeline.to(orb, {
          ...cornerPosition('left', 'middle', 0.82),
          rotation: -7,
          filter: 'brightness(0.92)',
          duration: 0.3,
          ease: 'back.out(1.25)',
        })
        orbTimeline.to(orb, {
          ...cornerPosition('right', 'top', 1),
          rotation: 7,
          filter: 'brightness(1.08)',
          duration: 0.3,
          ease: 'back.out(1.25)',
        })
        orbTimeline.to(orb, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          filter: 'brightness(1)',
          duration: 0.4,
          ease: 'back.out(1.2)',
        })
      }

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
