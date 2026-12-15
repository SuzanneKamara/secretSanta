import SecretSantaBackdrop from '../components/SecretSantaBackdrop'
import LandingContent from '../components/landing/LandingContent'
import { useLandingAnimations } from '../hooks/useLandingAnimations'

interface HomePageProps {
  onConfigure: () => void
}

function HomePage({ onConfigure }: HomePageProps) {
  const pageRef = useLandingAnimations()

  return (
    <main
      className="relative isolate min-h-screen overflow-hidden bg-[#f7f0e9] text-[#352824]"
      ref={pageRef}
    >
      <SecretSantaBackdrop />
      <LandingContent onConfigure={onConfigure} />
    </main>
  )
}

export default HomePage
