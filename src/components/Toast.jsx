import { useEffect } from 'react'
import { CheckCircleIcon, XCircleIcon } from './Icons'

/**
 * Small floating toast shown above the bottom nav.
 * Auto-dismisses after `duration` ms.
 */
export default function Toast({ message, variant = 'success', onClose, duration = 2200 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [onClose, duration])

  const Icon = variant === 'success' ? CheckCircleIcon : XCircleIcon
  const iconColor = variant === 'success' ? 'text-tg-green' : 'text-tg-orange'

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-2 rounded-xl2 bg-tg-card2 px-4 py-3 shadow-card">
        <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
        <p className="text-[14px] font-medium text-tg-text">{message}</p>
      </div>
    </div>
  )
}
