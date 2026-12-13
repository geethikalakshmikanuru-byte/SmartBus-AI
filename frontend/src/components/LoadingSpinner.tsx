
import { LoaderCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface LoadingSpinnerProps {
  message?: string
  size?: 'small' | 'medium' | 'large'
  fullScreen?: boolean
}

function LoadingSpinner({
  message,
  size = 'medium',
  fullScreen = false,
}: LoadingSpinnerProps) {
  const { t } = useTranslation()

  const sizeStyles = {
    small: 'h-5 w-5',
    medium: 'h-8 w-8',
    large: 'h-12 w-12',
  }

  const content = (
    <div
      className="flex flex-col items-center justify-center gap-3 p-6"
      role="status"
      aria-live="polite"
    >
      <LoaderCircle
        className={`${sizeStyles[size]} animate-spin text-blue-700`}
      />

      <p className="text-sm font-medium text-gray-600">
        {message || t('common.loading')}
      </p>
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        {content}
      </div>
    )
  }

  return content
}

export default LoadingSpinner
