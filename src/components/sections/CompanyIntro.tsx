import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../Reveal'
import { company } from '../../data/site'

export default function CompanyIntro() {
  return (
    <section className="section-pad-lg bg-offwhite">
      <div className="container-wide">
        <div className="eyebrow-row mb-12">
          <span className="rule" />
          <span className="eyebrow">Who We Are</span>
          <span className="ml-auto hidden font-mono text-[11px] uppercase tracking-[0.22em] text-ink/40 sm:block">
            01 — Introduction
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image */}
          <Reveal className="lg:col-span-6">
            <figure className="relative">
              <div className="aspect-[4/5] overflow-hidden sm:aspect-[5/5] lg:aspect-[4/5]">
                <img
                  src="/images/svc-valves.jpg"
                  alt="Insulated stainless-steel pipe manifold on an industrial site"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50">
                <span className="h-px w-6 bg-orange" />
                On site — stainless-clad insulation
              </figcaption>
            </figure>
          </Reveal>

          {/* Text */}
          <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
            <Reveal>
              <h2 className="display-xl text-ink">
                Engineering comfort.
                <br />
                Protecting performance.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-ink/70 sm:text-base">
                <p>
                  {company.name} was established on <span className="font-medium text-ink">1 April 2019</span>{' '}
                  as industrial insulation engineers and contractors — providing hot and cold
                  insulation for equipment and piping, together with the materials and skilled
                  application.
                </p>
                <p>
                  Founded by <span className="font-medium text-ink">{company.founder}</span>, who brings
                  two decades of experience in the field, the company pairs engineering know-how with a
                  manpower capacity of <span className="font-medium text-ink">150 people</span> to deliver
                  customised solutions across industry.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-ink/15 pt-8">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Established</dt>
                  <dd className="mt-1.5 font-display text-lg font-semibold text-ink">1 April 2019</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Founder</dt>
                  <dd className="mt-1.5 font-display text-lg font-semibold text-ink">{company.founder}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.24}>
              <Link to="/about" className="ulink mt-9 text-ink hover:text-orange">
                More about us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
