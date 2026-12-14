import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import Reveal from '../components/Reveal'
import Hero from '../components/sections/Hero'
import Marquee from '../components/sections/Marquee'
import CompanyIntro from '../components/sections/CompanyIntro'
import StatsBand from '../components/sections/StatsBand'
import ServicesGrid from '../components/sections/ServicesGrid'
import HowWeWork from '../components/sections/HowWeWork'
import IndustriesGrid from '../components/sections/IndustriesGrid'
import Founder from '../components/sections/Founder'
import References from '../components/sections/References'
import CtaBand from '../components/sections/CtaBand'
import { galleryImages } from '../data/site'

// Photos chosen so none repeats elsewhere on the homepage.
const previewIndexes = [0, 1, 2, 9]

export default function Home() {
  usePageMeta(
    'Mannat Insulation Engineering — Industrial Insulation Specialists',
    'Thermal, acoustic and thermo-acoustic insulation, HVAC/AC ducting and specialised industrial insulation across India. Engineered for extremes. Built for performance.',
  )

  return (
    <>
      <Hero />
      <Marquee />
      <CompanyIntro />
      <StatsBand />

      {/* Services */}
      <section className="section-pad-lg bg-navy">
        <div className="container-wide">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow-row mb-6">
                <span className="rule" />
                <span className="eyebrow">What We Do</span>
              </div>
              <h2 className="display-xl max-w-2xl text-white">
                Four disciplines.
                <br />
                One standard of engineering.
              </h2>
            </div>
            <Reveal>
              <Link to="/services" className="ulink shrink-0 text-white hover:text-orange">
                All services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <ServicesGrid />
        </div>
      </section>

      <HowWeWork tone="light" />

      {/* Industries */}
      <section className="section-pad-lg bg-navy">
        <div className="container-wide">
          <div className="mb-14 max-w-3xl">
            <div className="eyebrow-row mb-6">
              <span className="rule" />
              <span className="eyebrow">Industries We Serve</span>
            </div>
            <h2 className="display-xl text-white">Trusted across demanding sectors.</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-metal">
              From pharmaceutical reactors to petrochemical pipelines, we deliver insulation engineered
              to the conditions of each industry.
            </p>
          </div>
          <IndustriesGrid />
        </div>
      </section>

      <Founder />

      {/* References */}
      <section className="section-pad-lg bg-offwhite">
        <div className="container-wide">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow-row mb-6">
                <span className="rule" />
                <span className="eyebrow">Clients</span>
              </div>
              <h2 className="display-xl text-ink">Project references.</h2>
            </div>
            <Reveal>
              <Link to="/projects" className="ulink shrink-0 text-ink hover:text-orange">
                All projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <References />
        </div>
      </section>

      {/* Gallery preview */}
      <section className="section-pad-lg bg-navy">
        <div className="container-wide">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow-row mb-6">
                <span className="rule" />
                <span className="eyebrow">Our Work</span>
              </div>
              <h2 className="display-xl text-white">From the field.</h2>
            </div>
            <Reveal>
              <Link to="/gallery" className="ulink shrink-0 text-white hover:text-orange">
                View full gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
            {previewIndexes.map((idx, i) => {
              const img = galleryImages[idx]
              return (
                <Reveal key={img.src} delay={i * 0.08} className={i % 2 === 1 ? 'sm:mt-14' : ''}>
                  <Link to="/gallery" className="group relative block overflow-hidden">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-navy/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
