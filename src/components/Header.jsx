import { useCallback } from 'react'
import { site, whatsappLink } from '../data/site.js'
import { scrollToId, useActiveSection, useScrolled } from '../hooks/useUi.js'
import { Bag, Close, Menu, WhatsApp } from './Icons.jsx'

const NAV = [
  { id: 'collection', label: 'Collection' },
  { id: 'lookbook', label: 'Lookbook' },
  { id: 'atelier', label: 'Atelier' },
  { id: 'contact', label: 'Contact' }
]

const SECTION_IDS = NAV.map((item) => item.id)

export default function Header({ bagCount, onOpenBag, menuOpen, setMenuOpen }) {
  const scrolled = useScrolled(24)
  const active = useActiveSection(SECTION_IDS)
  const onHero = !scrolled && !menuOpen

  const handleNav = useCallback(
    (event, id) => {
      event.preventDefault()
      if (menuOpen) {
        setMenuOpen(false)
        window.setTimeout(() => scrollToId(id), 90)
      } else {
        scrollToId(id)
      }
    },
    [menuOpen, setMenuOpen]
  )

  const textTone = onHero ? 'text-ivory' : 'text-charcoal'

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      {/* Announcement bar — collapses on scroll and while the menu is open */}
      <div
        aria-hidden={scrolled || menuOpen}
        className="relative z-20 overflow-hidden bg-charcoal text-ivory transition-[max-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ maxHeight: scrolled || menuOpen ? 0 : 40 }}
      >
        <p className="flex h-10 items-center justify-center gap-2 px-4 text-center text-[9.5px] uppercase tracking-[0.24em] text-ivory/80 sm:text-[10px]">
          <span>SS27 — The Quiet Line</span>
          <span className="text-ivory/35">·</span>
          <span className="hidden sm:inline">Complimentary shipping over $250</span>
          <span className="hidden text-ivory/35 sm:inline">·</span>
          <span>Made in small runs</span>
        </p>
      </div>

      <header
        className={`relative z-20 transition-[background-color,border-color,color] duration-500 ${
          onHero
            ? 'border-b border-transparent bg-transparent text-ivory'
            : 'border-b border-line bg-ivory/90 text-charcoal backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[74px] md:px-10">
          <a
            href="#top"
            onClick={(event) => handleNav(event, 'top')}
            className={`font-display text-[21px] font-medium leading-none tracking-[0.18em] transition-colors md:text-[25px] ${textTone}`}
            aria-label="Atelier Nore — back to top"
          >
            {site.wordmark}
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleNav(event, item.id)}
                aria-current={active === item.id ? 'true' : undefined}
                className={`link-underline pb-1 text-[11px] uppercase tracking-[0.24em] transition-colors ${textTone} ${
                  onHero ? 'opacity-80 hover:opacity-100' : 'hover:text-charcoal'
                } ${active === item.id ? 'opacity-100' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onOpenBag}
              className={`hidden items-center gap-2 px-3 py-2 text-[11px] uppercase tracking-[0.24em] transition-opacity hover:opacity-70 lg:inline-flex ${textTone}`}
              aria-label={`Open shopping bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            >
              <Bag className="h-[18px] w-[18px]" />
              <span>Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className={`relative p-2.5 lg:hidden ${textTone}`}
              aria-label={`Open shopping bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            >
              <Bag className="h-[21px] w-[21px]" />
              {bagCount > 0 ? (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-charcoal px-1 text-[9px] font-medium leading-none text-ivory">
                  {bagCount}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className={`p-2.5 lg:hidden ${textTone}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <Close className="h-[22px] w-[22px]" /> : <Menu className="h-[22px] w-[22px]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="overlay-in fixed inset-0 z-10 flex flex-col bg-ivory text-charcoal lg:hidden"
        >
          <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-12 pt-28">
            <nav aria-label="Mobile">
              <ul className="border-t border-line">
                {NAV.map((item, index) => (
                  <li
                    key={item.id}
                    className="card-enter border-b border-line"
                    style={{ animationDelay: `${90 + index * 70}ms` }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleNav(event, item.id)}
                      className="flex items-baseline gap-5 py-5"
                    >
                      <span className="text-[10px] tabular-nums tracking-[0.2em] text-taupe">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[42px] font-light leading-none">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-10 flex flex-col gap-3.5 text-[12.5px] text-taupe-dark">
              <a href={`mailto:${site.email}`} className="link-underline w-fit pb-0.5">
                {site.email}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 pb-0.5"
              >
                <WhatsApp className="h-4 w-4" /> WhatsApp — {site.phoneDisplay}
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-underline w-fit pb-0.5">
                Instagram ↗
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                window.setTimeout(() => onOpenBag(), 140)
              }}
              className="mt-10 flex h-13 w-full items-center justify-center gap-2.5 border border-charcoal text-[11px] uppercase tracking-[0.24em]"
            >
              <Bag className="h-4 w-4" /> View bag ({bagCount})
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
