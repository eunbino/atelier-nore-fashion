import { asset, site, whatsappLink } from '../data/site.js'
import { ArrowUpRight, Instagram } from './Icons.jsx'
import Reveal from './Reveal.jsx'

const FACTS = [
  { label: 'Season', value: 'SS27' },
  { label: 'Pieces', value: '12' },
  { label: 'Ateliers', value: '4' }
]

export default function Lookbook() {
  return (
    <section id="lookbook" className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <figure>
              <div className="relative overflow-hidden bg-charcoal-soft">
                <img
                  src={asset('images/lookbook.webp')}
                  alt="Two models in the SS27 lookbook: one in an oat wool coat and ecru wide-leg trousers, one in a charcoal overcoat, standing in a sunlit empty gallery"
                  width="1344"
                  height="756"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] md:aspect-[16/9]"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[9.5px] uppercase tracking-[0.24em] text-ivory/50">
                <span>Lookbook — Volume 04</span>
                <span>Lisbon, 2026</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-5">
            <p className="eyebrow text-ivory/55">Lookbook — Volume 04</p>
            <h2 className="mt-5 font-display text-[46px] font-light leading-[0.98] tracking-[-0.01em] md:text-[64px]">
              Dressed in
              <br />
              <em className="italic">silence.</em>
            </h2>
            <p className="mt-6 max-w-md text-[14px] leading-[1.85] text-ivory/70">
              Shot over a single afternoon in an empty gallery in Lisbon, Volume 04 follows two silhouettes
              through the SS27 line — the long coat, the column dress, the wide trouser. No styling tricks;
              just cloth, daylight and room to breathe.
            </p>

            <div className="mt-8 flex flex-col gap-3 text-[11px] uppercase tracking-[0.22em] sm:flex-row sm:items-center sm:gap-8">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2.5 border-b border-ivory/30 pb-1.5 text-ivory/85 transition-colors hover:border-ivory hover:text-ivory"
              >
                <Instagram className="h-4 w-4" />
                View the lookbook on Instagram
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={whatsappLink(
                  'Hello Atelier Nore — could you send me the SS27 lookbook or let me know when new pieces arrive?'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 border-b border-ivory/30 pb-1.5 text-ivory/85 transition-colors hover:border-ivory hover:text-ivory"
              >
                Request the lookbook
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ivory/15 pt-8">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[9.5px] uppercase tracking-[0.22em] text-ivory/45">{fact.label}</dt>
                  <dd className="mt-2 font-display text-[34px] font-light leading-none">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
