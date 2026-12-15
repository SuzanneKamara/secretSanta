import Button from '../ui/Button'
import LandingStepsCard from './LandingStepsCard'

interface LandingContentProps {
  onConfigure: () => void
}

function LandingContent({ onConfigure }: LandingContentProps) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[768px] flex-col px-6 pb-10 pt-10 sm:px-12 sm:pt-14">
      <div className="landing-date relative z-10 inline-flex w-fit items-center gap-2 self-start rounded-full border border-white/85 bg-white/45 px-5 py-2.5 text-sm font-medium tracking-wide text-[#51413b] shadow-sm backdrop-blur-sm sm:text-base">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full border border-white/70 bg-[radial-gradient(circle_at_30%_25%,#fff_0%,#f3c6be_35%,#a9362b_100%)] shadow-[0_0_8px_rgba(169,54,43,0.42),inset_0_0_2px_rgba(255,255,255,0.9)]"
        />
        24 décembre · Édition 2026
      </div>

      <section
        aria-labelledby="landing-title"
        className="relative z-10 mt-auto flex flex-1 flex-col justify-end pb-8 pt-52 sm:pb-10 sm:pt-64"
      >
        <div className="landing-copy">
          <h1
            className="font-serif text-[clamp(4.5rem,16vw,7.6rem)] font-normal italic leading-[0.83] tracking-[-0.065em] text-[#30231f]"
            id="landing-title"
          >
            <span className="block">Secret</span>
            <span className="mt-3 block text-[#ad382c]">Santa</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-[1.65] text-[#665650] sm:text-[1.35rem]">
            Un tirage au sort, un seul appareil, et un fil rouge entre vous.
          </p>
        </div>

        <LandingStepsCard />

        <Button className="main-cta mt-6 sm:mt-8" onClick={onConfigure}>
          Configurer mon tirage
        </Button>
      </section>
    </div>
  )
}

export default LandingContent
