import type { Participant } from '../../lib/participants'
import ParticipantRow from './ParticipantRow'

interface ParticipantListProps {
  onRemove: (id: number) => void
  participants: Participant[]
}

function ParticipantList({ onRemove, participants }: ParticipantListProps) {
  return (
    <section
      aria-label="Participants ajoutés"
      className="participant-list mt-5"
    >
      {participants.length === 0 ? (
        <p className="rounded-[1.4rem] border border-white/55 bg-white/20 px-5 py-4 text-sm text-[#665650] backdrop-blur-xl">
          Ajoute au moins trois personnes pour préparer le tirage.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {participants.map((participant, index) => (
            <ParticipantRow
              index={index}
              key={participant.id}
              onRemove={onRemove}
              participant={participant}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default ParticipantList
