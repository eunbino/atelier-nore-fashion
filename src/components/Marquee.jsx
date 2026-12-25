const WORDS = [
  'SS27 — The Quiet Line',
  'Natural fibres only',
  'Small-run production',
  'Atelier Nore',
  'Made to be kept',
  'Women · Men · Essentials'
]

function Row() {
  return (
    <>
      {WORDS.map((word, index) => (
        <span key={`${word}-${index}`} className="flex shrink-0 items-center">
          <span className="px-7 font-display text-[26px] font-light italic leading-none text-charcoal/85 md:px-10 md:text-[30px]">
            {word}
          </span>
          <span aria-hidden="true" className="text-[10px] text-taupe">
            ✦
          </span>
        </span>
      ))}
    </>
  )
}

/** Slow editorial ticker between the hero and the collection. Decorative. */
export default function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-b border-line bg-ivory py-5">
      <div className="animate-marquee flex w-max items-center">
        <Row />
        <Row />
      </div>
    </div>
  )
}
