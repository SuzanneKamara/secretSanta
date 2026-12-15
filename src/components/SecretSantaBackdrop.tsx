import GlassOrb, { type GlassOrbPlacement } from './GlassOrb'

interface SecretSantaBackdropProps {
  glassPlacement?: GlassOrbPlacement
}

function SecretSantaBackdrop({
  glassPlacement = 'landing',
}: SecretSantaBackdropProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_10%,rgba(226,151,145,0.42),transparent_35%),radial-gradient(ellipse_at_78%_15%,rgba(249,231,173,0.55),transparent_34%),radial-gradient(ellipse_at_82%_76%,rgba(187,218,225,0.5),transparent_36%),radial-gradient(ellipse_at_22%_88%,rgba(247,205,172,0.42),transparent_34%)]"
      />

      <svg
        aria-hidden="true"
        className="ornament-thread pointer-events-none absolute left-1/2 top-0 -z-10 h-full min-h-[1100px] w-full max-w-[768px] -translate-x-1/2 overflow-visible opacity-65"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 768 1600"
      >
        <path
          d="M-55 235C45 120 190 185 265 270c56 63 14 176-74 158-98-20-64-172 53-189 73-10 132 35 189 83 92 64 154 126 187 165C650 410 560 440 570 487c-73-34-174-38-203 30-28 68 69 98 133 58 99-63 159-30 222 49 71 90 40 242-34 297-56 42-160-2-194 55-32 54 15 109 79 105 85-5 151-71 162-159 17-139 99-183 184-198"
          stroke="#ad382c"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
      </svg>

      <GlassOrb placement={glassPlacement} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-[61%] -z-10 size-52 rounded-full border border-white/80 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.96),transparent_18%),radial-gradient(circle_at_70%_75%,rgba(188,220,232,0.34),transparent_48%),linear-gradient(145deg,rgba(255,255,255,0.62),rgba(213,232,237,0.2))] shadow-[inset_0_0_35px_rgba(255,255,255,0.9),inset_-14px_-18px_28px_rgba(188,220,232,0.18),0_18px_44px_rgba(255,255,255,0.4)] backdrop-blur-sm"
      />
    </>
  )
}

export default SecretSantaBackdrop
