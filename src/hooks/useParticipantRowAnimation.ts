import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export function useParticipantRowAnimation(onRemove: () => void, index: number) {
  const rowRef = useRef<HTMLLIElement>(null)
  const exitTween = useRef<gsap.core.Tween | null>(null)
  const isExiting = useRef(false)
  const initialDelay = useRef(index * 0.06)
  const [isRemoving, setIsRemoving] = useState(false)

  useLayoutEffect(() => {
    const row = rowRef.current

    if (!row) {
      return
    }

    const media = gsap.matchMedia(row)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(row, {
        autoAlpha: 0,
        x: -12,
        duration: 0.35,
        delay: initialDelay.current,
        ease: 'power2.out',
      })
    })

    return () => {
      media.revert()
      exitTween.current?.kill()
    }
  }, [])

  const animateRemoval = useCallback(() => {
    const row = rowRef.current

    if (!row || isExiting.current) {
      return
    }

    isExiting.current = true
    setIsRemoving(true)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onRemove()
      return
    }

    exitTween.current = gsap.to(row, {
      autoAlpha: 0,
      x: 20,
      scale: 0.97,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: onRemove,
    })
  }, [onRemove])

  return { rowRef, isRemoving, animateRemoval }
}
