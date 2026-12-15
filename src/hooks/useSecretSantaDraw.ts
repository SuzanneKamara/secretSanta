import { useCallback, useState } from 'react'
import {
  createSecretSantaDraw,
  getParticipantSignature,
  type DrawSession,
} from '../lib/secretSantaDraw'
import { MIN_PARTICIPANTS, type Participant } from '../lib/participants'

export function useSecretSantaDraw(participants: Participant[]) {
  const [session, setSession] = useState<DrawSession | null>(null)
  const participantSignature = getParticipantSignature(participants)

  const startDraw = useCallback(() => {
    if (participants.length < MIN_PARTICIPANTS) {
      return false
    }

    setSession((current) => {
      if (current?.participantSignature === participantSignature) {
        return current
      }

      return {
        participantSignature,
        assignments: createSecretSantaDraw(participants),
        seenParticipantIds: [],
      }
    })

    return true
  }, [participantSignature, participants])

  const markParticipantSeen = useCallback((participantId: number) => {
    setSession((current) => {
      if (!current || current.seenParticipantIds.includes(participantId)) {
        return current
      }

      return {
        ...current,
        seenParticipantIds: [...current.seenParticipantIds, participantId],
      }
    })
  }, [])

  return { session, startDraw, markParticipantSeen }
}
