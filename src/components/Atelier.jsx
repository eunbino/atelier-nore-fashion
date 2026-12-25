import { asset } from '../data/site.js'
import Reveal from './Reveal.jsx'

const PILLARS = [
  {
    number: '01',
    title: 'Considered materials',
    copy: 'Wool from Biella, mulberry silk from Suzhou, GOTS-certified organic cotton from Porto. Natural fibres only — nothing synthetic, ever.'
  },
  {
    number: '02',
    title: 'Small-batch ateliers',
    copy: 'Four family-run workshops in Portugal and Italy, paid fair rates and visited in person every season. Never more than 200 pieces per run.'
  },
  {
    number: '03',
    title: 'Made to be kept',
    copy: 'Timeless cuts, repairable seams and a complimentary mending service for the life of the piece. Nothing is restocked; nothing is designed to expire.'
  }
]

const STATS = [
  { value: '12', label: 'Pieces per collection' },
  { value: '4', label: 'Partner ateliers' },
  { value: '100%', label: 'Natural fibres' },
  { value: '<200', label: 'Pieces per run' }
]

export default function Atelier() {
  return (
    <section id="atelier" className="bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Images */}
          <Reveal className="relative lg:col-span-6 lg:pb-16">
            <figure>
              <div className="overflow-hidden bg-stone-100">
                <img
                  src={asset('images/atelier.webp')}
                  alt="The Atelier Nore studio: rolled bolts of ivory and oat wool on an oak work table, a dress form and brass scissors by a tall window"
                  width="1152"
                  height="864"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3.5 text-[9.5px] uppercase tracking-[0.24em] text-taupe">
                The studio — Rua da Rosa, Lisbon
              </figcaption>
            </figure>

            <figure className="absolute -bottom-2 -right-2 hidden w-[38%] border-[7px] border-ivory shadow-[0_24px_50px_rgba(28,27,25,0.16)] md:block lg:-right-4">
              <img
                src={asset('images/detail-fabric.webp')}
                alt="Close-up of a hand resting on the soft, brushed surface of the oat wool coat"
                width="864"
                height="1152"
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </figure>
          </Reveal>

          {/* Story */}
          <div className="lg:col-span-6 lg:pl-4">
            <Reveal>
              <p className="eyebrow text-taupe-dark">The Atelier</p>
              <h2 className="mt-4 font-display text-[44px] font-light leading-[0.98] tracking-[-0.01em] text-charcoal md:text-[66px]">
                Fewer things,
                <br />
                <em className="italic">made properly.</em>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-8 max-w-xl text-[14.5px] leading-[1.9] text-taupe-dark">
                Atelier Nore is an independent clothing studio founded in 2019, working between Lisbon and
                Copenhagen. Each season we release one small collection — never more than twelve pieces —
                and cut it only from natural cloth: wool, cashmere, silk, linen and organic cotton.
              </p>
              <p className="mt-4 max-w-xl text-[14.5px] leading-[1.9] text-taupe-dark">
                Every piece is developed over several months with the four family-run ateliers we visit in
                person, then produced in a run of under 200. Nothing is restocked. The result is a wardrobe
                that is quieter, smaller, and made to be kept.
              </p>
            </Reveal>

            <Reveal delay={160} className="mt-9">
              <p className="font-display text-[34px] font-light italic leading-none text-charcoal">
                Naël Voss
              </p>
              <p className="mt-2 text-[9.5px] uppercase tracking-[0.24em] text-taupe">
                Founder &amp; Creative Director
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-11 border-t border-line">
              <ul className="divide-y divide-line">
                {PILLARS.map((pillar) => (
                  <li key={pillar.number} className="grid grid-cols-[44px_1fr] gap-4 py-5 md:gap-6">
                    <span className="font-display text-[24px] font-light italic leading-none text-taupe">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-[11px] uppercase tracking-[0.24em] text-charcoal">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-[13px] leading-[1.8] text-taupe-dark">{pillar.copy}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Numbers */}
        <Reveal className="mt-24 grid grid-cols-2 border-y border-line md:mt-32 md:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-1 py-8 md:px-8 md:py-10 ${
                index % 2 === 0 ? '' : 'border-l border-line'
              } ${index >= 2 ? 'border-t border-line md:border-t-0' : ''} ${
                index > 0 ? 'md:border-l md:border-line' : ''
              }`}
            >
              <p className="font-display text-[52px] font-light leading-none tracking-[-0.01em] text-charcoal md:text-[64px]">
                {stat.value}
              </p>
              <p className="mt-3 text-[9.5px] uppercase tracking-[0.24em] text-taupe-dark md:text-[10px]">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
