import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import Reveal from '../Reveal'
import { company } from '../../data/site'

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-navy">
      {/* restrained orange lighting accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-20 h-[26rem] w-[26rem] rounded-full opacity-[0.14]"
        style={{ background: 'radial-gradient(circle, #F36B38 0%, transparent 65%)' }}
      />
      <div className="container-wide relative py-24 lg:py-36">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="eyebrow-row mb-7">
              <span className="rule" />
              <span className="eyebrow">Let's Work Together</span>
            </div>
            <h2 className="display-xl text-white">
              Let's engineer
              <br />
              your next project.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-metal">
              Tell us about your pipelines, vessels, ducting or equipment and we'll scope a customised
              thermal, acoustic or cold insulation solution.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-4">
            <div className="flex flex-col gap-4 lg:items-end">
              <Link to="/contact" className="btn-primary w-full justify-center sm:w-auto">
                Request a Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${company.phones[0].replace(/\s/g, '')}`}
                className="btn-ghost w-full justify-center sm:w-auto"
              >
                <Phone className="h-4 w-4" />
                {company.phones[0]}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
