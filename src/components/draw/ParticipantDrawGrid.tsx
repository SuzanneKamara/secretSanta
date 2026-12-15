import type { Participant } from '../../lib/participants'

interface ParticipantDrawGridProps {
  onReveal: (participantId: number) => void
  participants: Participant[]
  seenParticipantIds: number[]
}

const tints = [
  'bg-[linear-gradient(145deg,rgba(238,212,206,0.72),rgba(255,255,255,0.38))]',
  'bg-[linear-gradient(145deg,rgba(200,222,232,0.76),rgba(255,255,255,0.38))]',
  'bg-[linear-gradient(145deg,rgba(228,236,218,0.76),rgba(255,255,255,0.38))]',
  'bg-[linear-gradient(145deg,rgba(242,229,190,0.76),rgba(255,255,255,0.38))]',
]

function ParticipantDrawGrid({
  onReveal,
  participants,
  seenParticipantIds,
}: ParticipantDrawGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4">
      {participants.map((participant, index) => {
        const hasSeen = seenParticipantIds.includes(participant.id)

        return (
          <li className="draw-participant" key={participant.id}>
            <button
              aria-label={
                hasSeen
                  ? `${participant.name}, destinataire déjà révélé`
                  : `Révéler le destinataire de ${participant.name}`
              }
              className={`flex aspect-[0.94] w-full flex-col items-start justify-between rounded-[1.7rem] border border-white/75 p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_14px_34px_rgba(83,68,64,0.08)] backdrop-blur-2xl backdrop-saturate-150 transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad382c] disabled:cursor-default disabled:opacity-70 sm:aspect-[1.08] sm:p-5 ${
                tints[index % tints.length]
              } ${hasSeen ? '' : 'hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_38px_rgba(83,68,64,0.14)] motion-reduce:transition-none'}`}
              disabled={hasSeen}
              onClick={() => onReveal(participant.id)}
              type="button"
            >
              <span className="font-serif text-[clamp(1.45rem,6vw,2rem)] italic leading-tight text-[#3d302b] sm:text-3xl">
                {participant.name}
              </span>
              <span
                className={`text-xs font-medium sm:text-sm ${
                  hasSeen ? 'text-[#857a74]' : 'text-[#ad382c]'
                }`}
              >
                {hasSeen ? 'Vu ✓' : 'Toucher pour révéler'}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default ParticipantDrawGrid
