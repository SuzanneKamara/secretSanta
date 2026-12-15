import { MIN_PARTICIPANTS, type Participant } from './participants'

export interface DrawSession {
  participantSignature: string
  assignments: Record<number, number>
  seenParticipantIds: number[]
}

export function getParticipantSignature(participants: readonly Participant[]) {
  return participants.map(({ id }) => id).join(',')
}

export function createSecretSantaDraw(
  participants: readonly Participant[],
): Record<number, number> {
  if (participants.length < MIN_PARTICIPANTS) {
    throw new RangeError(
      `At least ${MIN_PARTICIPANTS} participants are required for a draw.`,
    )
  }

  const participantIds = participants.map(({ id }) => id)
  if (new Set(participantIds).size !== participantIds.length) {
    throw new Error('Participant IDs must be unique to create a draw.')
  }

  for (let attempt = 0; attempt < 1000; attempt += 1) {
    const recipients = [...participantIds]

    for (let index = recipients.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1))
      const currentRecipient = recipients[index]
      const nextRecipient = recipients[swapIndex]

      if (currentRecipient === undefined || nextRecipient === undefined) {
        throw new Error('Could not generate a complete draw.')
      }

      recipients[index] = nextRecipient
      recipients[swapIndex] = currentRecipient
    }

    if (recipients.some((recipientId, index) => recipientId === participantIds[index])) {
      continue
    }

    const assignments: Record<number, number> = {}
    participantIds.forEach((participantId, index) => {
      const recipientId = recipients[index]

      if (recipientId === undefined) {
        throw new Error('Could not generate a complete draw.')
      }

      assignments[participantId] = recipientId
    })

    return assignments
  }

  throw new Error('Could not generate a valid draw after 1000 attempts.')
}
