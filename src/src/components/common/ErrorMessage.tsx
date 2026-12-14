
import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from './Button'

interface ErrorMessageProps {
  message?: string
  onRetry?: () => void
  title?: string
}

export function ErrorMessage({
  message = 'Something went wrong. Please try again.',
  onRetry,
  title = 'Unable to load content',
}: ErrorMessageProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-red-500/20 bg-red-500/5 px-5 py-10 text-center"
      role="alert"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10">
        <AlertCircle className="h-7 w-7 text-red-400" />
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-bold text-cine-text">
          {title}
        </h3>

        <p className="max-w-sm text-sm text-cine-muted">
          {message}
        </p>
      </div>

      {onRetry && (
        <Button
          variant="outline"
          onClick={onRetry}
          leftIcon={<RefreshCw className="h-4 w-4" />}
        >
          Try Again
        </Button>
      )}
    </div>
  )
}
