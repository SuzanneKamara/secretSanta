import { useGlassOrb } from '../hooks/useGlassOrb'

export type GlassOrbPlacement = 'landing' | 'participants'

interface GlassOrbProps {
  placement?: GlassOrbPlacement
}

function GlassOrb({ placement = 'landing' }: GlassOrbProps) {
  const { containerRef, canvasRef } = useGlassOrb()
  const placementClasses =
    placement === 'participants'
      ? 'right-[-8%] top-[42svh] w-[min(48vw,20rem)]'
      : '-right-[4%] top-[12svh] w-[min(52vw,24rem)] sm:-right-[1%]'

  return (
    <div
      aria-hidden="true"
      className={`glass-orb pointer-events-none absolute -z-10 aspect-square ${placementClasses}`}
      ref={containerRef}
    >
      <div className="absolute inset-0 rounded-full border border-white/90 bg-white/25 shadow-[inset_0_0_42px_rgba(255,255,255,0.8),inset_-18px_-24px_50px_rgba(188,220,232,0.17),0_20px_70px_rgba(255,255,255,0.58)] backdrop-blur-[10px] backdrop-saturate-150" />
      <canvas className="absolute inset-0 size-full" ref={canvasRef} />
      <div className="absolute inset-[2.5%] rounded-full border border-white/30 bg-[radial-gradient(ellipse_at_31%_23%,rgba(255,255,255,0.78),transparent_16%),radial-gradient(ellipse_at_72%_71%,rgba(199,226,235,0.2),transparent_42%)]" />
      <span className="absolute left-[27%] top-[19%] size-2 rounded-full bg-white shadow-[0_0_18px_9px_rgba(255,255,255,0.8)]" />
      <span className="absolute left-[17%] top-[29%] h-10 w-1.5 rotate-[-38deg] rounded-full bg-white/50 blur-[2px]" />
      <span className="absolute bottom-[13%] right-[22%] h-16 w-2 rotate-[-38deg] rounded-full bg-white/25 blur-[5px]" />
    </div>
  )
}

export default GlassOrb
