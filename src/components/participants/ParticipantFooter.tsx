import Button from '../ui/Button'
import { MIN_PARTICIPANTS } from '../../lib/participants'

interface ParticipantFooterProps {
  count: number
  onLaunch: () => void
}

function ParticipantFooter({ count, onLaunch }: ParticipantFooterProps) {
  const canLaunch = count >= MIN_PARTICIPANTS

  return (
    <footer className="participant-footer mt-auto pt-8 text-center">
      <p
        aria-live="polite"
        className="text-sm font-medium text-[#665650]"
        id="participant-count"
      >
        {count} participant{count === 1 ? '' : 's'} · {MIN_PARTICIPANTS} minimum
      </p>
      <Button
        aria-describedby="participant-count"
        className="mt-3 w-full"
        disabled={!canLaunch}
        onClick={onLaunch}
      >
        Lancer le tirage
      </Button>
      {!canLaunch && (
        <p className="sr-only" role="status">
          Ajoutez encore {MIN_PARTICIPANTS - count} participant
          {MIN_PARTICIPANTS - count === 1 ? '' : 's'} pour lancer le tirage.
        </p>
      )}
    </footer>
  )
}

export default ParticipantFooter
