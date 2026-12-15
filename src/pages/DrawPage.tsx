import { useCallback, useEffect, useRef, useState } from 'react'
import Button from '../components/ui/Button'
import DrawProgress from '../components/draw/DrawProgress'
import OrganizerRecapDialog from '../components/draw/OrganizerRecapDialog'
import ParticipantDrawGrid from '../components/draw/ParticipantDrawGrid'
import RevealScreen from '../components/draw/RevealScreen'
import SecretSantaBackdrop from '../components/SecretSantaBackdrop'
import type { Participant } from '../lib/participants'
import type { DrawSession } from '../lib/secretSantaDraw'

interface DrawPageProps {
  onMarkParticipantSeen: (participantId: number) => void
  participants: Participant[]
  session: DrawSession
}

type OrganizerDialogMode = 'confirm' | 'summary' | null

function DrawPage({
  onMarkParticipantSeen,
  participants,
  session,
}: DrawPageProps) {
  const [activeParticipantId, setActiveParticipantId] = useState<number | null>(
    null,
  )
  const [organizerDialogMode, setOrganizerDialogMode] =
    useState<OrganizerDialogMode>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (activeParticipantId === null) {
      titleRef.current?.focus()
    }
  }, [activeParticipantId])

  const closeReveal = useCallback(() => {
    if (activeParticipantId === null) return

    onMarkParticipantSeen(activeParticipantId)
    setActiveParticipantId(null)
  }, [activeParticipantId, onMarkParticipantSeen])

  const dismissOrganizerDialog = useCallback(
    () => setOrganizerDialogMode(null),
    [],
  )
  const confirmOrganizerRecap = useCallback(
    () => setOrganizerDialogMode('summary'),
    [],
  )

  if (activeParticipantId !== null) {
    const activeParticipant = participants.find(
      (participant) => participant.id === activeParticipantId,
    )
    const recipientId = session.assignments[activeParticipantId]
    const recipient =
      recipientId === undefined
        ? undefined
        : participants.find((participant) => participant.id === recipientId)

    if (!activeParticipant || !recipient) {
      throw new Error(
        `The draw session is missing an assignment for participant ${activeParticipantId}.`,
      )
    }

    return (
      <RevealScreen
        onClose={closeReveal}
        participant={activeParticipant}
        recipient={recipient}
      />
    )
  }

  const discoveredCount = participants.filter((participant) =>
    session.seenParticipantIds.includes(participant.id),
  ).length
  const allParticipantsHaveSeen = discoveredCount === participants.length

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f7f0e9] text-[#352824]">
      <SecretSantaBackdrop glassPlacement="participants" />

      <div className="mx-auto flex min-h-screen w-full max-w-[768px] flex-col px-6 pb-8 pt-10 sm:px-12 sm:pb-10 sm:pt-14">
        <section
          aria-labelledby="draw-title"
          className="relative z-10 flex flex-1 flex-col"
        >
          <h1
            className="font-serif text-[clamp(2.8rem,10vw,4.8rem)] italic leading-[0.94] tracking-[-0.045em] text-[#30231f]"
            id="draw-title"
            ref={titleRef}
            tabIndex={-1}
          >
            Le tirage
            <br />
            est fait.
          </h1>
          <p className="mt-4 max-w-[32rem] text-base leading-relaxed text-[#5e534f] sm:text-lg">
            Passez l’appareil : chacun touche son prénom, à l’abri des regards.
          </p>

          <div className="mt-7">
            <DrawProgress
              discoveredCount={discoveredCount}
              totalCount={participants.length}
            />
          </div>

          <div className="mt-4">
            <ParticipantDrawGrid
              onReveal={setActiveParticipantId}
              participants={participants}
              seenParticipantIds={session.seenParticipantIds}
            />
          </div>

          {allParticipantsHaveSeen && (
            <p className="mt-4 text-center text-sm font-medium text-[#665650]" role="status">
              Tout le monde a découvert son destinataire.
            </p>
          )}

          <footer className="mt-auto pt-8">
            <Button
              aria-haspopup="dialog"
              className="w-full gap-2"
              onClick={() => setOrganizerDialogMode('confirm')}
              size="compact"
              variant="glass"
            >
              <svg
                aria-hidden="true"
                className="size-4"
                fill="none"
                viewBox="0 0 24 24"
              >
                <rect
                  height="9"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  width="13"
                  x="5.5"
                  y="10.5"
                />
                <path
                  d="M8 10.5V7.75a4 4 0 0 1 8 0v2.75"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              </svg>
              Voir le récapitulatif complet
            </Button>
          </footer>
        </section>
      </div>

      {organizerDialogMode && (
        <OrganizerRecapDialog
          mode={organizerDialogMode}
          onConfirm={confirmOrganizerRecap}
          onDismiss={dismissOrganizerDialog}
          participants={participants}
          session={session}
        />
      )}
    </main>
  )
}

export default DrawPage
