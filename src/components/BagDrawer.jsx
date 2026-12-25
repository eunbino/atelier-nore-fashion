import { useEffect, useMemo, useRef } from 'react'
import { categoryLabel, productById } from '../data/products.js'
import { asset, money } from '../data/site.js'
import { Close, Minus, Plus } from './Icons.jsx'

export default function BagDrawer({ items, onClose, onUpdateQty, onRemove, onEnquiry, onExplore }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const product = productById(item.id)
          return product ? { ...item, product } : null
        })
        .filter(Boolean),
    [items]
  )

  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0)

  useEffect(() => {
    const panel = panelRef.current
    const previouslyFocused = document.activeElement
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const nodes = Array.from(
        panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null)
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true })
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[75]" role="dialog" aria-modal="true" aria-labelledby="bag-title">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close shopping bag"
        onClick={onClose}
        className="overlay-in absolute inset-0 cursor-default bg-charcoal/50 backdrop-blur-[2px]"
      />

      <aside
        ref={panelRef}
        className="drawer-in absolute inset-y-0 right-0 flex w-full max-w-[430px] flex-col bg-ivory shadow-[-30px_0_80px_rgba(0,0,0,0.18)]"
      >
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 id="bag-title" className="font-display text-[28px] font-light leading-none">
            Your bag <span className="text-taupe">({count})</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="-mr-1 flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-stone-100"
          >
            <Close className="h-[18px] w-[18px]" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl font-light italic text-charcoal">Your bag is empty.</p>
            <p className="mt-3 max-w-[260px] text-[13px] leading-relaxed text-taupe-dark">
              Twelve pieces, one line. Start with the coat that opened the season.
            </p>
            <button
              type="button"
              onClick={onExplore}
              className="mt-8 inline-flex h-12 items-center bg-charcoal px-7 text-[11px] uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-charcoal-soft"
            >
              Explore the collection
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map((line) => {
                const key = `${line.id}::${line.size}`
                return (
                  <li key={key} className="flex gap-4 py-5">
                    <div className="h-[116px] w-[88px] shrink-0 overflow-hidden bg-stone-100">
                      <img
                        src={asset(line.product.image)}
                        alt=""
                        width="88"
                        height="116"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[9.5px] uppercase tracking-[0.2em] text-taupe">
                            {categoryLabel[line.product.category]}
                          </p>
                          <p className="mt-1 font-display text-[20px] font-medium leading-tight">
                            {line.product.name}
                          </p>
                          <p className="mt-1 text-[11.5px] text-taupe-dark">
                            {line.product.color} · Size {line.size}
                          </p>
                        </div>
                        <p className="shrink-0 text-[12.5px] tabular-nums">
                          {money(line.product.price * line.qty)}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex h-9 items-center border border-line-strong">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(key, -1)}
                            aria-label={`Decrease quantity of ${line.product.name}`}
                            className="flex h-full w-9 items-center justify-center transition-colors hover:bg-stone-100"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-[12px] tabular-nums" aria-live="polite">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(key, 1)}
                            aria-label={`Increase quantity of ${line.product.name}`}
                            className="flex h-full w-9 items-center justify-center transition-colors hover:bg-stone-100"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(key)}
                          className="link-underline pb-0.5 text-[10px] uppercase tracking-[0.2em] text-taupe-dark hover:text-charcoal"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <footer className="border-t border-line bg-ivory-soft px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] uppercase tracking-[0.24em] text-taupe-dark">Subtotal</span>
                <span className="font-display text-[30px] font-light tabular-nums">{money(subtotal)}</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-taupe">
                Shipping and any duties are confirmed by the studio. This concept demo does not process
                payments.
              </p>
              <button
                type="button"
                onClick={() => onEnquiry(lines, subtotal)}
                className="mt-4 flex h-13 w-full items-center justify-center bg-charcoal px-6 text-[11px] uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-charcoal-soft"
              >
                Send bag as an enquiry
              </button>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 w-full py-2 text-center text-[10px] uppercase tracking-[0.24em] text-taupe-dark transition-colors hover:text-charcoal"
              >
                Continue browsing
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
