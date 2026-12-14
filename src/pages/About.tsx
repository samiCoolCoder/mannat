import { Check } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import StatsBand from '../components/sections/StatsBand'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import Founder from '../components/sections/Founder'
import CtaBand from '../components/sections/CtaBand'
import { company } from '../data/site'

const highlights = [
  'Solution-based thermal, acoustic & thermo-acoustic insulation',
  'Designed for India’s varied topography and climatic conditions',
  'Quality Management System with strict working protocols',
  'Health, Safety & Environment (HSE) policy on every site',
  'Custom-manufactured materials to suit tailor-made needs',
  'Material combinations designed for optimum comfort',
]

export default function About() {
  usePageMeta(
    'About — Mannat Insulation Engineering',
    'Established in 2019 by Ravindra Patle, Mannat Insulation Engineering provides thermal, acoustic and industrial insulation with material supply, skilled application and a strict quality and HSE approach.',
  )

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        crumb="About"
        image="/images/proj_x157_1.jpg"
        title={
          <>
            Engineering comfort.
            <br />
            Protecting performance.
          </>
        }
        intro="Industrial insulation engineers and contractors delivering hot, cold, acoustic and thermo-acoustic solutions — with the materials and the skilled manpower to apply them."
      />

      {/* Story */}
      <section className="section-pad-lg bg-offwhite">
        <div className="container-wide grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="eyebrow-row mb-6">
              <span className="rule" />
              <span className="eyebrow">Our Story</span>
            </div>
            <Reveal>
              <h2 className="display-lg text-ink">A well-established name in industrial insulation.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-ink/70 sm:text-base">
                <p>
                  Established on <span className="font-medium text-ink">{company.established}</span>,{' '}
                  {company.name} is involved in hot and cold insulation of equipment and piping, with a
                  manpower capacity of <span className="font-medium text-ink">150 people</span>. We provide
                  the insulation along with its material, as a well-maintained and established company.
                </p>
                <p>
                  Our services are solution-based and designed with India's vast topography and changing
                  climatic conditions in mind. We have designed and manufactured various solutions for
                  thermal, acoustic and thermo-acoustic comfort and fire safety — all custom-manufactured
                  to suit tailor-made needs.
                </p>
                <p>
                  We adhere to a Quality Management System and follow a strict set of protocols, including
                  an HSE (Health, Safety and Environment) policy, for your assurance that the organisation
                  providing these comforts meets the standards you expect.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
            <Reveal delay={0.15}>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/45">
                What defines our work
              </p>
              <ul className="border-t border-ink/15">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-4 border-b border-ink/15 py-4">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                    <p className="text-[15px] leading-relaxed text-ink">{h}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <StatsBand />
      <WhyChooseUs tone="light" />
      <Founder tone="dark" />
      <CtaBand />
    </>
  )
}
