import { useCallback, useRef, useState } from 'react'
import { normalizeParticipantName, type Participant } from '../lib/participants'

export function useParticipants() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [error, setError] = useState<string | null>(null)
  const nextId = useRef(0)

  const addParticipant = useCallback(
    (value: string) => {
      const name = value.trim().normalize('NFC')

      if (!name) {
        setError('Saisis un prénom pour l’ajouter.')
        return false
      }

      const key = normalizeParticipantName(name)
      const duplicate = participants.find(
        (participant) => normalizeParticipantName(participant.name) === key,
      )

      if (duplicate) {
        setError(`« ${duplicate.name} » est déjà dans la liste.`)
        return false
      }

      nextId.current += 1
      setParticipants((current) => [...current, { id: nextId.current, name }])
      setError(null)
      return true
    },
    [participants],
  )

  const removeParticipant = useCallback((id: number) => {
    setParticipants((current) => current.filter((participant) => participant.id !== id))
    setError(null)
  }, [])

  const clearError = useCallback(() => setError(null), [])

  return {
    participants,
    error,
    addParticipant,
    removeParticipant,
    clearError,
  }
}
