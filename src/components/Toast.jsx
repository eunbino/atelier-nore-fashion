import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { Check, Close } from './Icons.jsx'

const ToastContext = createContext(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
    const timer = timers.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  const toast = useCallback(
    (message, { action = null, duration = 4200 } = {}) => {
      const id = ++nextId.current
      // One toast at a time — replace any previous message so the stack never crowds the page.
      timers.current.forEach((timer) => window.clearTimeout(timer))
      timers.current.clear()
      setToasts([{ id, message, action }])
      const timer = window.setTimeout(() => dismiss(id), duration)
      timers.current.set(id, timer)
      return id
    },
    [dismiss]
  )

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex flex-col items-center gap-2 px-4 md:bottom-8"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            role="status"
            className="toast-in pointer-events-auto flex max-w-[calc(100vw-2rem)] items-center gap-3 border border-ivory/10 bg-charcoal px-4 py-3 text-[12.5px] tracking-[0.01em] text-ivory shadow-[0_18px_40px_rgba(28,27,25,0.28)] sm:max-w-md sm:px-5"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ivory/15 text-ivory">
              <Check className="h-3 w-3" />
            </span>
            <span className="leading-snug">{item.message}</span>
            {item.action ? (
              <button
                type="button"
                onClick={() => {
                  item.action.onClick?.()
                  dismiss(item.id)
                }}
                className="ml-1 shrink-0 border-b border-ivory/60 pb-0.5 text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-ivory"
              >
                {item.action.label}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="Dismiss notification"
              className="-mr-1 ml-1 shrink-0 p-1 text-ivory/60 transition-colors hover:text-ivory"
            >
              <Close className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
