
interface SkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string
  height?: string
}

export function Skeleton({
  className = '',
  variant = 'rectangular',
  width,
  height,
}: SkeletonProps) {
  const variants = {
    text: 'rounded-md',
    circular: 'rounded-full',
    rectangular: 'rounded-xl',
  }

  return (
    <div
      aria-hidden="true"
      className={[
        'animate-pulse bg-white/10',
        variants[variant],
        className,
      ].join(' ')}
      style={{ width, height }}
    />
  )
}

export function MovieCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton
        variant="rectangular"
        className="aspect-[2/3] w-full"
      />
      <Skeleton variant="text" width="75%" height="16px" />
      <Skeleton variant="text" width="45%" height="12px" />
    </div>
  )
}

export function MovieGridSkeleton({
  count = 8,
}: {
  count?: number
}) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: count }, (_, index) => (
        <MovieCardSkeleton key={index} />
      ))}
    </div>
  )
}
