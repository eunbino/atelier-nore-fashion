import { useMemo, useRef, useState } from 'react'
import { categories, categoryLabel, products } from '../data/products.js'
import { asset, money, whatsappLink } from '../data/site.js'
import { ArrowUpRight, Plus } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function ProductCard({ product, index, onQuickView }) {
  const isSoldOut = product.soldOut?.length === product.sizes.length

  return (
    <article
      className="card-enter group relative flex flex-col"
      style={{ animationDelay: `${Math.min(index, 7) * 70}ms` }}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100">
        <img
          src={asset(product.image)}
          alt={product.alt}
          width="864"
          height="1152"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />

        {product.badge ? (
          <span className="absolute left-3 top-3 z-[2] bg-ivory/92 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.22em] text-charcoal backdrop-blur-sm">
            {product.badge}
          </span>
        ) : null}

        {/* Desktop hover reveal */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 bottom-3 z-[2] hidden translate-y-3 items-center justify-center bg-ivory/95 py-3.5 text-[10px] uppercase tracking-[0.26em] text-charcoal opacity-0 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 md:flex"
        >
          Quick view
        </span>

        {/* Touch affordance */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 z-[2] flex h-8 w-8 items-center justify-center rounded-full bg-ivory/92 text-charcoal md:hidden"
        >
          <Plus className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3 md:mt-4">
        <div className="min-w-0">
          <p className="text-[9.5px] uppercase tracking-[0.22em] text-taupe md:text-[10px]">
            {categoryLabel[product.category]}
          </p>
          <h3 className="mt-1.5 font-display text-[19px] font-medium leading-[1.15] text-charcoal md:text-[23px]">
            {product.name}
          </h3>
        </div>
        <p className="shrink-0 pt-4 text-[12.5px] tabular-nums tracking-wide text-charcoal md:pt-5 md:text-[13px]">
          {money(product.price)}
        </p>
      </div>

      <p className="mt-1.5 flex items-center gap-2 text-[11px] text-taupe-dark">
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full ring-1 ring-charcoal/15"
          style={{ backgroundColor: product.colorHex }}
        />
        {product.color}
        {isSoldOut ? <span className="text-error">· Sold out</span> : null}
      </p>

      {/* Full-card click target for the quick view */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`Quick view — ${product.name}, ${product.color}, ${money(product.price)}`}
        className="absolute inset-0 z-[3] cursor-pointer focus-visible:outline-offset-4"
      >
        <span className="sr-only">Quick view</span>
      </button>
    </article>
  )
}

export default function Collection({ onQuickView }) {
  const [active, setActive] = useState('all')
  const tabRefs = useRef({})

  const counts = useMemo(() => {
    const map = { all: products.length }
    for (const c of categories) {
      if (c.id !== 'all') map[c.id] = products.filter((p) => p.category === c.id).length
    }
    return map
  }, [])

  const visible = useMemo(
    () => (active === 'all' ? products : products.filter((p) => p.category === active)),
    [active]
  )

  const onTabKeyDown = (event, index) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % categories.length
    if (event.key === 'ArrowLeft') next = (index - 1 + categories.length) % categories.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = categories.length - 1
    const nextId = categories[next].id
    setActive(nextId)
    tabRefs.current[nextId]?.focus()
  }

  return (
    <section id="collection" className="bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-16">
          <Reveal>
            <p className="eyebrow text-taupe-dark">The Collection — SS27</p>
            <h2 className="mt-4 font-display text-[44px] font-light leading-[0.98] tracking-[-0.01em] text-charcoal md:text-[68px]">
              Twelve pieces,
              <br />
              <em className="italic">one line.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-sm md:pb-1.5">
            <p className="text-[13.5px] leading-[1.8] text-taupe-dark">
              Each piece is cut from natural fibre and produced in a small run of under 200. Filter by
              category, then select a piece for fabric notes, fit and sizing.
            </p>
          </Reveal>
        </div>

        {/* Filter tabs */}
        <div className="mt-10 flex items-end justify-between gap-6 border-b border-line md:mt-14">
          <div
            role="tablist"
            aria-label="Filter the collection by category"
            className="no-scrollbar -mx-1 flex gap-6 overflow-x-auto px-1 md:gap-11"
          >
            {categories.map((category, index) => {
              const selected = active === category.id
              return (
                <button
                  key={category.id}
                  ref={(node) => {
                    tabRefs.current[category.id] = node
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={selected}
                  aria-controls="collection-grid"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(category.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`relative shrink-0 pb-4 text-[11px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                    selected ? 'text-charcoal' : 'text-taupe hover:text-charcoal'
                  }`}
                >
                  {category.label}
                  <span className="ml-1.5 text-[10px] tabular-nums tracking-[0.08em] text-taupe">
                    {counts[category.id]}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-px w-full origin-left bg-charcoal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              )
            })}
          </div>
          <p className="hidden shrink-0 pb-4 text-[10px] uppercase tracking-[0.22em] text-taupe md:block">
            Showing {visible.length} of {products.length}
          </p>
        </div>

        {/* Grid */}
        <div
          id="collection-grid"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          key={active}
          className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-10 md:mt-12 md:grid-cols-3 md:gap-x-6 md:gap-y-16 xl:grid-cols-4"
        >
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} onQuickView={onQuickView} />
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-[12.5px] text-taupe-dark md:mt-20 md:flex-row md:items-center">
          <p className="max-w-xl leading-relaxed">
            Every piece is produced once, in a run of under 200. When a size is gone, it does not return.
          </p>
          <a
            href={whatsappLink(
              "Hello Atelier Nore — could you tell me about availability and upcoming pieces in the SS27 collection?"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-2 pb-1 text-[11px] uppercase tracking-[0.24em] text-charcoal"
          >
            Enquire about availability
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
