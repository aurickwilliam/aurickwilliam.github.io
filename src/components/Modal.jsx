import { useModal } from '../hooks'
import { Icon } from './ui'

export default function Modal({ open, onClose, label, children, className = 'max-w-2xl' }) {
  useModal(open, onClose)
  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`animate-pop-in relative max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          autoFocus
          className="absolute top-3 right-3 z-10 rounded-full bg-white/80 p-2 text-zinc-700 backdrop-blur hover:bg-white hover:text-zinc-950 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
        >
          <Icon name="close" />
        </button>
        {children}
      </div>
    </div>
  )
}
