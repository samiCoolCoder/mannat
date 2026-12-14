import { Quote } from 'lucide-react'
import Reveal from '../Reveal'
import { company } from '../../data/site'

/** Type-led founder statement — the quote is the centrepiece, not a placeholder box. */
export default function Founder({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const light = tone === 'light'
  const t = {
    section: light ? 'bg-offwhite' : 'bg-steel',
    heading: light ? 'text-ink' : 'text-white',
    body: light ? 'text-ink/70' : 'text-metal',
    quote: light ? 'text-ink' : 'text-white',
    rule: light ? 'border-ink/15' : 'border-white/10',
    note: light ? 'text-ink/45' : 'text-metal',
  }

  return (
    <section className={`section-pad-lg ${t.section}`}>
      <div className="container-wide">
        <div className="eyebrow-row mb-8">
          <span className="rule" />
          <span className="eyebrow">The Founder</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Heading + story */}
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className={`display-xl ${t.heading}`}>
                Built on experience.
                <br />
                Driven by commitment.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={`mt-8 space-y-5 text-[15px] leading-relaxed sm:text-base ${t.body}`}>
                <p>
                  After two decades in the insulation field,{' '}
                  <span className={t.heading}>{company.founder}</span> set out to build his own company
                  — to generate employment and deliver customised insulation solutions shaped around
                  each client's requirements.
                </p>
                <p>
                  That founding idea still drives the business: giving clients not just multiple
                  material options, but the freedom to customise solutions around smart design and the
                  structural flexibility their specific applications demand.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Quote */}
          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8 lg:self-center">
            <figure className={`border-t pt-8 ${t.rule}`}>
              <Quote className="h-8 w-8 text-orange" />
              <blockquote className={`mt-5 display-lg ${t.quote}`}>
                "We are here to guide and serve in any means possible when it comes to insulation."
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-orange/60 font-display text-sm font-bold text-orange">
                  RP
                </span>
                <span>
                  <span className={`block font-display text-base font-semibold ${t.heading}`}>
                    {company.founder}
                  </span>
                  <span className={`mt-0.5 block font-mono text-[10px] uppercase tracking-[0.18em] ${t.note}`}>
                    Founder &amp; Proprietor · portrait to be added
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
