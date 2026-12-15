import { useState } from 'react'
import DrawPage from './pages/DrawPage'
import HomePage from './pages/HomePage'
import ParticipantsPage from './pages/ParticipantsPage'
import { useParticipants } from './hooks/useParticipants'
import { useSecretSantaDraw } from './hooks/useSecretSantaDraw'

function App() {
  const [screen, setScreen] = useState<'home' | 'participants' | 'draw'>('home')
  const {
    participants,
    error,
    addParticipant,
    removeParticipant,
    clearError,
  } = useParticipants()
  const { session, startDraw, markParticipantSeen } =
    useSecretSantaDraw(participants)

  const launchDraw = () => {
    if (startDraw()) {
      setScreen('draw')
    }
  }

  if (screen === 'home') {
    return <HomePage onConfigure={() => setScreen('participants')} />
  }

  if (screen === 'participants') {
    return (
      <ParticipantsPage
        error={error}
        onAdd={addParticipant}
        onBack={() => setScreen('home')}
        onClearError={clearError}
        onLaunch={launchDraw}
        onRemove={removeParticipant}
        participants={participants}
      />
    )
  }

  if (!session) {
    throw new Error('A draw session must exist before opening the draw screen.')
  }

  return (
    <DrawPage
      onMarkParticipantSeen={markParticipantSeen}
      participants={participants}
      session={session}
    />
  )
}

export default App
