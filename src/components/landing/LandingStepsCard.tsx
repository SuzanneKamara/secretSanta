const steps = [
  'Ajoutez les prénoms',
  'Lancez le tirage',
  'Chacun découvre en secret',
]

function LandingStepsCard() {
  return (
    <div className="steps-card relative mt-10 rounded-[2rem] border border-white/75 bg-[linear-gradient(120deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.14)_54%,rgba(225,240,244,0.22)_100%)] px-5 py-[18px] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-18px_34px_rgba(255,255,255,0.12),0_18px_60px_rgba(109,68,51,0.08)] backdrop-blur-2xl backdrop-saturate-150 sm:mt-12 sm:px-10 sm:py-8">
      <ol
        aria-label="Les étapes du Secret Santa"
        className="flex flex-col gap-3 sm:gap-6"
      >
        {steps.map((step, index) => (
          <li
            className="step-row relative z-10 flex items-center gap-4 text-base font-medium text-[#40332e] sm:gap-6 sm:text-xl"
            key={step}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#d6bb5d] bg-[#f5e7a9]/80 font-serif text-sm text-[#504528] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)] sm:size-[3.5rem] sm:text-xl">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default LandingStepsCard
