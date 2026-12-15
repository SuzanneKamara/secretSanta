import { useEffect, useRef } from 'react'
import type { Participant } from '../../lib/participants'
import type { DrawSession } from '../../lib/secretSantaDraw'
import Button from '../ui/Button'

type DialogMode = 'confirm' | 'summary'

interface OrganizerRecapDialogProps {
  mode: DialogMode
  onConfirm: () => void
  onDismiss: () => void
  participants: Participant[]
  session: DrawSession
}

function OrganizerRecapDialog({
  mode,
  onConfirm,
  onDismiss,
  participants,
  session,
}: OrganizerRecapDialogProps) {
  const dialogRef = useRef<HTMLElement>(null)
  const cancelButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const returnFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const initialFocus =
      mode === 'confirm' ? cancelButtonRef.current : closeButtonRef.current
    initialFocus?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onDismiss()
        return
      }

      if (event.key !== 'Tab') return

      const buttons = Array.from(
        dialog.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'),
      )
      const firstButton = buttons[0]
      const lastButton = buttons[buttons.length - 1]

      if (!firstButton || !lastButton) return

      if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault()
        lastButton.focus()
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault()
        firstButton.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (returnFocus?.isConnected) returnFocus.focus()
    }
  }, [mode, onDismiss])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#4d525c]/35 p-6 backdrop-blur-md">
      <section
        aria-describedby="organizer-dialog-description"
        aria-labelledby="organizer-dialog-title"
        aria-modal="true"
        className="w-full max-w-[26rem] rounded-[2rem] border border-white/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.78),rgba(226,234,237,0.72))] p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_24px_70px_rgba(37,39,47,0.2)] backdrop-blur-2xl backdrop-saturate-150 sm:p-8"
        ref={dialogRef}
        role={mode === 'confirm' ? 'alertdialog' : 'dialog'}
        tabIndex={-1}
      >
        <span
          aria-hidden="true"
          className="mx-auto grid size-11 place-items-center rounded-full border border-white/80 bg-[#f5e7a9]/65 text-[#40332e] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]"
        >
          <svg className="size-5" fill="none" viewBox="0 0 24 24">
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
        </span>

        <h2
          className="mt-4 font-serif text-3xl italic leading-tight text-[#3d302b] sm:text-4xl"
          id="organizer-dialog-title"
        >
          {mode === 'confirm' ? 'Êtes-vous sûr ?' : 'Récapitulatif complet'}
        </h2>
        <p
          className="mt-3 text-sm leading-relaxed text-[#665650] sm:text-base"
          id="organizer-dialog-description"
        >
          {mode === 'confirm'
            ? 'Attention aux spoilers : toutes les paires s’afficheront en clair à l’écran.'
            : 'Toutes les attributions sont visibles uniquement dans cette vue organisateur.'}
        </p>

        {mode === 'summary' && (
          <ul className="mt-5 max-h-[45vh] space-y-2 overflow-y-auto text-left">
            {participants.map((participant) => {
              const recipientId = session.assignments[participant.id]
              const recipient = participants.find(
                (candidate) => candidate.id === recipientId,
              )

              if (!recipient) {
                throw new Error(
                  `The draw has no recipient for participant ${participant.id}.`,
                )
              }

              return (
                <li
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/70 bg-white/40 px-4 py-3 text-sm text-[#40332e] backdrop-blur-xl"
                  key={participant.id}
                >
                  <span className="font-medium">{participant.name}</span>
                  <span aria-hidden="true" className="text-[#ad382c]">
                    →
                  </span>
                  <span className="font-serif text-base italic">
                    {recipient.name}
                  </span>
                </li>
              )
            })}
          </ul>
        )}

        <div className="mt-6 flex gap-3">
          {mode === 'confirm' ? (
            <>
              <Button
                className="min-w-0 flex-1"
                onClick={onDismiss}
                ref={cancelButtonRef}
                size="compact"
                variant="glass"
              >
                Annuler
              </Button>
              <Button
                className="min-w-0 flex-1"
                onClick={onConfirm}
                size="compact"
              >
                Afficher
              </Button>
            </>
          ) : (
            <Button
              className="w-full"
              onClick={onDismiss}
              ref={closeButtonRef}
              size="compact"
              variant="glass"
            >
              Fermer le récapitulatif
            </Button>
          )}
        </div>
      </section>
    </div>
  )
}

export default OrganizerRecapDialog
