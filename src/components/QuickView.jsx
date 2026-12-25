import { useEffect, useRef, useState } from 'react'
import { categoryLabel } from '../data/products.js'
import { asset, money, whatsappLink } from '../data/site.js'
import { Bag, Close, Plus, WhatsApp } from './Icons.jsx'

const FOCUSABLE =
  'a[href], button:not([disabled]), details summary, input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

export default function QuickView({ product, onClose, onAddToBag }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const [size, setSize] = useState(() => (product.sizes.length === 1 ? product.sizes[0] : null))
  const [sizeError, setSizeError] = useState('')

  // Escape to close, Tab trapped inside the dialog, focus restored on close.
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
      const nodes = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      )
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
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

  const handleAdd = () => {
    if (!size) {
      setSizeError('Please select a size first.')
      return
    }
    setSizeError('')
    onAddToBag(product, size)
  }

  const enquiryMessage = `Hello Atelier Nore — I'd like to ask about ${product.name} (${product.color}${
    size ? `, size ${size}` : ''
  }) from the SS27 collection.`

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      aria-describedby="quickview-desc"
    >
      <button
        type="button"
        aria-label="Close quick view"
        tabIndex={-1}
        onClick={onClose}
        className="overlay-in absolute inset-0 cursor-default bg-charcoal/60 backdrop-blur-[3px]"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className="panel-in relative z-10 flex max-h-[93svh] w-full max-w-[1000px] flex-col overflow-y-auto bg-ivory shadow-[0_40px_120px_rgba(0,0,0,0.35)] outline-none md:max-h-[88vh] md:flex-row md:overflow-hidden"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ivory/90 text-charcoal backdrop-blur-sm transition-colors hover:bg-white md:right-4 md:top-4"
        >
          <Close className="h-[18px] w-[18px]" />
        </button>

        {/* Image */}
        <div className="relative w-full shrink-0 overflow-hidden bg-stone-100 md:w-[46%]">
          <img
            src={asset(product.image)}
            alt={product.alt}
            width="864"
            height="1152"
            className="aspect-[4/5] h-full w-full object-cover md:absolute md:inset-0 md:aspect-auto"
          />
          {product.badge ? (
            <span className="absolute left-4 top-4 bg-ivory/92 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.22em] text-charcoal backdrop-blur-sm">
              {product.badge}
            </span>
          ) : null}
          <p className="absolute bottom-4 left-4 hidden text-[9.5px] uppercase tracking-[0.22em] text-ivory/85 md:block">
            SS27 — {categoryLabel[product.category]}
          </p>
        </div>

        {/* Details */}
        <div className="flex-1 p-6 pb-10 md:overflow-y-auto md:p-10 md:pt-11">
          <p className="eyebrow pr-12 text-taupe-dark">
            {categoryLabel[product.category]} — SS27
          </p>
          <h2
            id="quickview-title"
            className="mt-3 pr-8 font-display text-[38px] font-light leading-[1.02] tracking-[-0.01em] text-charcoal md:text-[44px]"
          >
            {product.name}
          </h2>
          <p className="mt-3 text-[17px] tabular-nums tracking-wide text-charcoal">
            {money(product.price)}
            <span className="ml-3 text-[11px] uppercase tracking-[0.18em] text-taupe">USD</span>
          </p>

          <p id="quickview-desc" className="mt-5 text-[13.5px] leading-[1.8] text-taupe-dark">
            {product.description}
          </p>

          {/* Colour */}
          <div className="mt-6 flex items-center gap-3 text-[12px] text-charcoal">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full ring-1 ring-charcoal/20"
              style={{ backgroundColor: product.colorHex }}
            />
            <span className="text-[10px] uppercase tracking-[0.22em] text-taupe">Colour</span>
            <span>{product.color}</span>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">Size</p>
              <p className="text-[11px] text-taupe-dark">
                {size ? `Selected: ${size}` : 'Select a size'}
              </p>
            </div>
            <div
              role="group"
              aria-label="Select a size"
              className="mt-3 flex flex-wrap gap-2"
              aria-describedby={sizeError ? 'size-error' : undefined}
            >
              {product.sizes.map((label) => {
                const isOut = product.soldOut?.includes(label)
                const selected = size === label
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={isOut}
                    aria-pressed={selected}
                    aria-label={isOut ? `${label} — sold out` : `Size ${label}`}
                    onClick={() => {
                      setSize(label)
                      setSizeError('')
                    }}
                    className={`h-11 min-w-[54px] border px-3 text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 ${
                      isOut
                        ? 'cursor-not-allowed border-line text-taupe/50 line-through'
                        : selected
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-line-strong text-charcoal hover:border-charcoal'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
            {sizeError ? (
              <p id="size-error" role="alert" className="mt-2.5 text-[12px] text-error">
                {sizeError}
              </p>
            ) : null}
            {product.soldOut?.length ? (
              <p className="mt-2.5 text-[11px] text-taupe">
                Sold out in {product.soldOut.join(', ')} — the run is not restocked.
              </p>
            ) : null}
          </div>

          {/* Add to bag */}
          <button
            type="button"
            onClick={handleAdd}
            className="mt-6 flex h-13 w-full items-center justify-center gap-3 bg-charcoal px-6 text-[11px] uppercase tracking-[0.26em] text-ivory transition-colors duration-300 hover:bg-charcoal-soft"
          >
            <Bag className="h-4 w-4" />
            Add to bag — {money(product.price)}
          </button>
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-taupe">
            <span>Complimentary shipping over $250 · 30-day returns</span>
          </div>

          {/* Fabric & care — always visible */}
          <dl className="mt-7 border-t border-line text-[12.5px] leading-[1.75] text-taupe-dark">
            <div className="grid grid-cols-[74px_1fr] gap-4 border-b border-line py-3.5">
              <dt className="eyebrow pt-0.5 text-[9.5px] text-taupe">Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            <div className="grid grid-cols-[74px_1fr] gap-4 border-b border-line py-3.5">
              <dt className="eyebrow pt-0.5 text-[9.5px] text-taupe">Care</dt>
              <dd>{product.care}</dd>
            </div>
          </dl>

          {/* Accordions */}
          <details className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[10px] uppercase tracking-[0.24em] text-charcoal">
              Fit &amp; sizing
              <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <div className="pb-5 text-[12.5px] leading-[1.8] text-taupe-dark">
              <p>{product.fit}</p>
              <p className="mt-2">
                Between sizes, or unsure?{' '}
                <a
                  href={whatsappLink(enquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline pb-0.5 text-charcoal"
                >
                  Message the studio on WhatsApp
                </a>{' '}
                — we usually reply within a few hours.
              </p>
            </div>
          </details>

          <details className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[10px] uppercase tracking-[0.24em] text-charcoal">
              Delivery &amp; returns
              <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <div className="pb-5 text-[12.5px] leading-[1.8] text-taupe-dark">
              <p>
                Dispatched in 2–4 working days from Lisbon. Complimentary shipping on orders over $250;
                flat $18 otherwise. 30-day returns on unworn pieces with tags attached.
              </p>
              <p className="mt-2 text-taupe">Demonstration store — no orders are placed or paid for.</p>
            </div>
          </details>

          {/* WhatsApp enquiry for this piece */}
          <a
            href={whatsappLink(enquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-charcoal"
          >
            <WhatsApp className="h-4 w-4 text-taupe-dark" />
            <span className="link-underline pb-0.5">Ask about this piece on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  )
}
