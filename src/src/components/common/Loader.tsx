
interface LoaderProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  fullScreen?: boolean
}

const sizes = {
  sm: 'h-5 w-5 border-2',
  md: 'h-9 w-9 border-[3px]',
  lg: 'h-14 w-14 border-4',
}

export function Loader({
  size = 'md',
  text = 'Loading...',
  fullScreen = false,
}: LoaderProps) {
  return (
    <div
      className={[
        'flex flex-col items-center justify-center gap-3',
        fullScreen ? 'min-h-screen w-full' : 'py-8',
      ].join(' ')}
      role="status"
      aria-live="polite"
    >
      <div
        className={[
          'animate-spin rounded-full border-cine-primary/20 border-t-cine-primary',
          sizes[size],
        ].join(' ')}
      />

      {text && (
        <p className="text-sm font-medium text-cine-muted">
          {text}
        </p>
      )}

      <span className="sr-only">{text}</span>
    </div>
  )
}
