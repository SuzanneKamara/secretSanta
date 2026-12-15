interface DrawProgressProps {
  discoveredCount: number
  totalCount: number
}

function DrawProgress({ discoveredCount, totalCount }: DrawProgressProps) {
  const progress = totalCount === 0 ? 0 : (discoveredCount / totalCount) * 100
  const verb = discoveredCount === 1 ? 'a découvert' : 'ont découvert'

  return (
    <div className="draw-progress">
      <div
        aria-label={`${discoveredCount} sur ${totalCount} participants ont découvert leur destinataire`}
        aria-valuemax={totalCount}
        aria-valuemin={0}
        aria-valuenow={discoveredCount}
        className="h-1.5 overflow-hidden rounded-full bg-white/55 shadow-[inset_0_1px_2px_rgba(70,50,45,0.12)]"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-[#ad382c] transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-right text-xs font-medium text-[#665650] sm:text-sm">
        {discoveredCount} sur {totalCount} {verb}
      </p>
    </div>
  )
}

export default DrawProgress
