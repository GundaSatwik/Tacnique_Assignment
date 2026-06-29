import { useEffect } from 'react'

function ToastList({ toasts, onRemove }) {
  useEffect(() => {
    if (toasts.length === 0) {
      return undefined
    }

    const timers = toasts.map((toast) =>
      setTimeout(() => {
        onRemove(toast.id)
      }, 3000),
    )

    return () => {
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [toasts, onRemove])

  return (
    <div className="toast-list" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type}`}>
          <span>{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            aria-label="Close notification"
            onClick={() => onRemove(toast.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default ToastList
