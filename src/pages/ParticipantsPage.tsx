import Button from '../components/ui/Button'
import ParticipantFooter from '../components/participants/ParticipantFooter'
import ParticipantForm from '../components/participants/ParticipantForm'
import ParticipantList from '../components/participants/ParticipantList'
import SecretSantaBackdrop from '../components/SecretSantaBackdrop'
import { useParticipantPageAnimations } from '../hooks/useParticipantPageAnimations'
import type { Participant } from '../lib/participants'

interface ParticipantsPageProps {
  error: string | null
  onAdd: (name: string) => boolean
  onBack: () => void
  onClearError: () => void
  onLaunch: () => void
  onRemove: (id: number) => void
  participants: Participant[]
}

function ParticipantsPage({
  error,
  onAdd,
  onBack,
  onClearError,
  onLaunch,
  onRemove,
  participants,
}: ParticipantsPageProps) {
  const pageRef = useParticipantPageAnimations()

  return (
    <main
      className="relative isolate min-h-screen overflow-hidden bg-[#f7f0e9] text-[#352824]"
      ref={pageRef}
    >
      <SecretSantaBackdrop glassPlacement="participants" />

      <div className="mx-auto flex min-h-screen w-full max-w-[768px] flex-col px-6 pb-8 pt-8 sm:px-12 sm:pb-10 sm:pt-12">
        <header className="participant-header relative z-10 flex items-start justify-between">
          <Button
            aria-label="Retour à l’accueil"
            onClick={onBack}
            size="icon"
            variant="glass"
          >
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="m14.5 5-7 7 7 7"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </Button>
          <p className="pt-1 text-right text-sm font-medium leading-tight text-[#665650]">
            Étape 2 sur
            <br />3
          </p>
        </header>

        <section
          aria-labelledby="participants-title"
          className="relative z-10 mt-7 flex flex-1 flex-col sm:mt-10"
        >
          <h1
            className="participant-title max-w-[34rem] font-serif text-[clamp(2.7rem,10vw,4.6rem)] italic leading-[0.94] tracking-[-0.045em] text-[#30231f]"
            id="participants-title"
          >
            Qui joue
            <br />
            cette année ?
          </h1>

          <div className="mt-7 sm:mt-9">
            <ParticipantForm
              error={error}
              onAdd={onAdd}
              onClearError={onClearError}
            />
            <ParticipantList
              onRemove={onRemove}
              participants={participants}
            />
          </div>

          <ParticipantFooter count={participants.length} onLaunch={onLaunch} />
        </section>
      </div>
    </main>
  )
}

export default ParticipantsPage
