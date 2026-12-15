import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { createGlassOrbScene } from '../lib/glassOrbScene'

export function useGlassOrb() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current

    if (!container || !canvas) {
      return
    }

    const glassOrb = createGlassOrbScene(container, canvas)

    if (!glassOrb) {
      return
    }

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.ticker.add(glassOrb.render)
      gsap.to(glassOrb.group.position, {
        y: 0.055,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(glassOrb.group.rotation, {
        y: Math.PI * 2,
        duration: 38,
        repeat: -1,
        ease: 'none',
      })

      return () => gsap.ticker.remove(glassOrb.render)
    })

    return () => {
      media.revert()
      glassOrb.dispose()
    }
  }, [])

  return { containerRef, canvasRef }
}
