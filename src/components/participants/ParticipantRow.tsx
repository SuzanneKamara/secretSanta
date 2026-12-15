import { useCallback } from 'react'
import type { Participant } from '../../lib/participants'
import { useParticipantRowAnimation } from '../../hooks/useParticipantRowAnimation'
import Button from '../ui/Button'

interface ParticipantRowProps {
  index: number
  onRemove: (id: number) => void
  participant: Participant
}

const tints = [
  'bg-[linear-gradient(110deg,rgba(207,225,211,0.62),rgba(255,255,255,0.28))]',
  'bg-[linear-gradient(110deg,rgba(238,211,205,0.58),rgba(255,255,255,0.26))]',
  'bg-[linear-gradient(110deg,rgba(199,220,232,0.62),rgba(255,255,255,0.28))]',
  'bg-[linear-gradient(110deg,rgba(239,226,183,0.66),rgba(255,255,255,0.28))]',
]

function ParticipantRow({ index, onRemove, participant }: ParticipantRowProps) {
  const removeParticipant = useCallback(
    () => onRemove(participant.id),
    [onRemove, participant.id],
  )
  const { rowRef, isRemoving, animateRemoval } = useParticipantRowAnimation(
    removeParticipant,
    index,
  )

  return (
    <li
      className={`participant-row flex min-h-14 items-center gap-3 rounded-[1.4rem] border border-white/75 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_24px_rgba(95,74,68,0.07)] backdrop-blur-2xl backdrop-saturate-150 sm:min-h-16 sm:gap-4 sm:px-4 ${tints[index % tints.length]}`}
      ref={rowRef}
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full border border-white/70 bg-white/55 font-serif text-lg italic text-[#5b4b42] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)] sm:size-10"
      >
        {participant.name.charAt(0).toLocaleUpperCase('fr-FR')}
      </span>
      <span className="min-w-0 flex-1 truncate text-base font-medium text-[#40332e] sm:text-lg">
        {participant.name}
      </span>
      <Button
        aria-label={`Supprimer ${participant.name}`}
        className="text-[#40332e] hover:bg-white/45"
        disabled={isRemoving}
        onClick={animateRemoval}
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
            d="m6 6 12 12M18 6 6 18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </svg>
      </Button>
    </li>
  )
}

export default ParticipantRow
