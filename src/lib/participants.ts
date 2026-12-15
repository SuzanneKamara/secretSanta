export const MIN_PARTICIPANTS = 3

export interface Participant {
  id: number
  name: string
}

export function normalizeParticipantName(name: string) {
  return name.trim().normalize('NFC').toLocaleLowerCase('fr-FR')
}
