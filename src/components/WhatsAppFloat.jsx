import { site, whatsappLink } from '../data/site.js'
import { WhatsApp } from './Icons.jsx'

/** Floating WhatsApp enquiry button — prefilled message, works on every screen size. */
export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-5 right-5 z-[55] md:bottom-7 md:right-7">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${site.brand} on WhatsApp (demo number, opens with a prefilled message)`}
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-charcoal text-ivory shadow-[0_14px_36px_rgba(28,27,25,0.32)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] hover:bg-charcoal-soft md:h-14 md:w-auto md:gap-3 md:px-5"
      >
        <WhatsApp className="h-5.5 w-5.5 text-[#D9C7A6] md:h-5 md:w-5" />
        <span className="hidden text-[10px] uppercase tracking-[0.24em] md:inline">WhatsApp us</span>

        {/* Hover tooltip (desktop) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full right-0 mb-3 hidden translate-y-1 whitespace-nowrap border border-line bg-ivory px-3.5 py-2.5 text-[11px] text-charcoal opacity-0 shadow-[0_10px_30px_rgba(28,27,25,0.14)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block"
        >
          Questions? We usually reply within a few hours.
        </span>
      </a>
    </div>
  )
}
