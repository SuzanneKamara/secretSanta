import { useEffect, useRef } from 'react'
import type { Participant } from '../../lib/participants'
import Button from '../ui/Button'
import SecretSantaBackdrop from '../SecretSantaBackdrop'
import { useRevealAnimation } from '../../hooks/useRevealAnimation'

interface RevealScreenProps {
  onClose: () => void
  participant: Participant
  recipient: Participant
}

function RevealScreen({ onClose, participant, recipient }: RevealScreenProps) {
  const cardRef = useRevealAnimation(participant.id)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[#f7f0e9] text-[#352824]">
      <SecretSantaBackdrop glassPlacement="participants" />

      <section
        aria-labelledby="reveal-title"
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-[768px] flex-col px-6 pb-8 pt-8 sm:px-12 sm:pb-10 sm:pt-12"
      >
        <div className="flex flex-col items-center text-center">
          <p className="text-sm font-medium leading-tight text-[#665650]">
            Au tour de
          </p>
          <h1
            className="font-serif text-4xl italic leading-tight text-[#30231f] sm:text-5xl"
            id="reveal-title"
            ref={titleRef}
            tabIndex={-1}
          >
            {participant.name}
          </h1>
        </div>

        <div className="flex flex-1 items-center justify-center py-7">
          <div
            className="relative aspect-[0.76] w-full max-w-[20rem] overflow-hidden rounded-[2.4rem] border border-white/85 bg-[linear-gradient(145deg,rgba(251,241,226,0.64),rgba(226,237,239,0.56))] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-24px_50px_rgba(255,255,255,0.18),0_24px_64px_rgba(79,67,62,0.13)] backdrop-blur-2xl backdrop-saturate-150 sm:max-w-[22rem]"
            ref={cardRef}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.32)_0px,rgba(255,255,255,0.32)_2px,transparent_2px,transparent_12px)]"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-[#b33b30]/75"
            />
            <div
              aria-hidden="true"
              className="absolute left-0 top-[27%] h-[2px] w-full bg-[#b33b30]/75"
            />
            <svg
              aria-hidden="true"
              className="absolute left-1/2 top-[27%] w-40 -translate-x-1/2 -translate-y-1/2 sm:w-48"
              fill="none"
              viewBox="0 0 180 100"
            >
              <defs>
                <radialGradient cx="30%" cy="25%" id="reveal-orb-gradient" r="75%">
                  <stop offset="0%" stopColor="#fff3ef" />
                  <stop offset="38%" stopColor="#eab1a9" />
                  <stop offset="100%" stopColor="#8f281f" />
                </radialGradient>
              </defs>
              <path
                d="M90 50C60 10 16 6 22 36c3 15 34 12 68 14-34 2-65-1-68 14-6 30 38 26 68-14 30 40 74 44 68 14-3-15-34-12-68-14 34-2 65 1 68-14 6-30-38-26-68 14Z"
                stroke="#ad382c"
                strokeWidth="2"
              />
              <circle
                cx="90"
                cy="50"
                fill="url(#reveal-orb-gradient)"
                r="4"
                stroke="rgba(255,255,255,0.8)"
                strokeWidth="0.8"
              />
              <circle cx="89" cy="49" fill="white" opacity="0.9" r="1" />
            </svg>

            <div className="absolute inset-x-7 bottom-[16%] z-10 text-left sm:inset-x-10">
              <p className="max-w-[12rem] text-sm font-medium leading-snug text-[#51413b] sm:text-base">
                Tu offres un cadeau à
              </p>
              <p
                aria-live="polite"
                className="mt-1 break-words font-serif text-[clamp(3.2rem,14vw,5rem)] italic leading-[0.95] text-[#ad382c]"
              >
                {recipient.name}
              </p>
            </div>
          </div>
        </div>

        <Button className="w-full" onClick={onClose}>
          J’ai noté, refermer
        </Button>
      </section>
    </main>
  )
}

export default RevealScreen
