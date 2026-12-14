const words = [
  'Thermal Insulation',
  'Cold Insulation',
  'Acoustic & Thermo-acoustic',
  'HVAC & AC Ducting',
  'Material Supply',
  'Skilled Application',
  'Quality & HSE',
]

function Row({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-8 font-display text-lg font-medium tracking-tight text-white/70 sm:text-xl">
            {w}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-orange/80" />
        </span>
      ))}
    </div>
  )
}

/** Thin scrolling company-introduction strip beneath the hero. */
export default function Marquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-steel py-5">
      <div className="marquee-track">
        <Row />
        <Row ariaHidden />
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-steel to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-steel to-transparent" />
    </section>
  )
}
