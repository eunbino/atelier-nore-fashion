import { asset, site } from '../data/site.js'
import { scrollToId } from '../hooks/useUi.js'
import { ArrowRight } from './Icons.jsx'

export default function Hero() {
  const go = (event, id) => {
    event.preventDefault()
    scrollToId(id)
  }

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-charcoal text-ivory">
      <img
        src={asset('images/hero.webp')}
        alt="A model in an oversized oat wool coat and ecru column skirt standing against a warm ivory plaster wall in soft window light"
        width="1344"
        height="756"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[74%_center] md:object-[center_30%]"
      />

      {/* Legibility washes — quiet, never a heavy scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/70 via-charcoal/25 to-transparent md:from-charcoal/60 md:via-charcoal/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/75 via-transparent to-charcoal/25"
      />
      <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-12 pt-36 md:px-10 md:pb-16 md:pt-40">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <p className="eyebrow flex items-center gap-3 text-ivory/75">
              <span className="h-px w-8 bg-ivory/50" aria-hidden="true" />
              {site.season} — Collection 04
            </p>
            <h1 className="mt-6 font-display text-[clamp(3.6rem,11vw,8.75rem)] font-light leading-[0.88] tracking-[-0.025em]">
              The Quiet
              <br />
              <em className="font-light italic">Line</em>
            </h1>
            <p className="mt-7 max-w-md text-[14px] leading-[1.8] text-ivory/80 md:text-[15px]">
              Twelve considered pieces, cut from natural cloth and finished by hand in small runs. Made to
              be worn quietly, for years.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#collection"
                onClick={(event) => go(event, 'collection')}
                className="group inline-flex h-12 items-center gap-3 bg-ivory px-7 text-[11px] uppercase tracking-[0.24em] text-charcoal transition-colors duration-500 hover:bg-white"
              >
                Explore the collection
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <a
                href="#atelier"
                onClick={(event) => go(event, 'atelier')}
                className="link-underline pb-1 text-[11px] uppercase tracking-[0.24em] text-ivory/90 hover:text-ivory"
              >
                Our story
              </a>
            </div>
          </div>

          <figure className="hidden max-w-[220px] border-l border-ivory/25 pl-5 lg:block">
            <figcaption className="text-[10px] uppercase tracking-[0.22em] text-ivory/55">
              Look 01 — SS27
            </figcaption>
            <p className="mt-2 font-display text-2xl font-light italic leading-snug text-ivory/90">
              The Draped Wool Coat, in Oat
            </p>
            <a
              href="#collection"
              onClick={(event) => go(event, 'collection')}
              className="link-underline mt-3 inline-block pb-0.5 text-[10px] uppercase tracking-[0.22em] text-ivory/70 hover:text-ivory"
            >
              Shop look 01
            </a>
          </figure>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-ivory/20 pt-5 md:mt-14 md:pr-44">
          <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-ivory/55">
            <span className="scroll-cue block h-6 w-px bg-ivory/60" aria-hidden="true" />
            Scroll to discover
          </p>
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.24em] text-ivory/55">
            <span className="hidden sm:inline">Women · Men · Essentials</span>
            <span className="hidden md:inline">Edition of 200</span>
          </div>
        </div>
      </div>
    </section>
  )
}
