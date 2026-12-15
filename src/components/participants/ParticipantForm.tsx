import { useState, type FormEvent } from 'react'
import Button from '../ui/Button'

interface ParticipantFormProps {
  error: string | null
  onAdd: (name: string) => boolean
  onClearError: () => void
}

function ParticipantForm({ error, onAdd, onClearError }: ParticipantFormProps) {
  const [name, setName] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (onAdd(name)) {
      setName('')
    }
  }

  return (
    <form className="participant-form" noValidate onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="participant-name">
        Prénom du participant
      </label>
      <div
        className={`flex items-center gap-2 rounded-full border bg-[linear-gradient(115deg,rgba(255,255,255,0.68),rgba(255,255,255,0.34))] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_30px_rgba(95,74,68,0.09)] backdrop-blur-2xl backdrop-saturate-150 ${
          error ? 'border-[#b33b30]/65' : 'border-white/80'
        }`}
      >
        <input
          aria-describedby={error ? 'participant-name-error' : undefined}
          aria-invalid={Boolean(error)}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-[#40332e] outline-none placeholder:text-[#796c66] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#a9362b]/50 sm:px-5 sm:text-lg"
          id="participant-name"
          name="participantName"
          onChange={(event) => {
            setName(event.target.value)
            if (error) onClearError()
          }}
          placeholder="Ajouter un prénom"
          required
          value={name}
        />
        <Button className="shrink-0" size="compact" type="submit">
          Ajouter
        </Button>
      </div>
      {error && (
        <p
          className="mt-2 px-5 text-sm font-medium text-[#a12f26]"
          id="participant-name-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </form>
  )
}

export default ParticipantForm
