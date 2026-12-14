import Reveal from '../Reveal'
import { references } from '../../data/site'

/** Typographic client directory (warm white) — no logo cards, just ruled columns. */
export default function References() {
  return (
    <div>
      <div className="grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-16">
        {references.map((ref, i) => (
          <Reveal key={ref.name} delay={(i % 2) * 0.05}>
            <div className="group flex items-baseline justify-between gap-4 border-b border-ink/15 py-5">
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-[11px] tabular-nums text-ink/35">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-base font-semibold uppercase tracking-tight text-ink transition-colors duration-300 group-hover:text-orange sm:text-lg">
                  {ref.name}
                </span>
              </div>
              {ref.location && (
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">
                  {ref.location}
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-7 font-mono text-[11px] leading-relaxed tracking-wide text-ink/40">
        Client project references. Company names are shown as text where official logos are unavailable.
      </p>
    </div>
  )
}
