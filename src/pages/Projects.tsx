import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import PageHeader from '../components/PageHeader'
import References from '../components/sections/References'
import Reveal from '../components/Reveal'
import CtaBand from '../components/sections/CtaBand'
import { galleryImages } from '../data/site'

export default function Projects() {
  usePageMeta(
    'Projects & Clients — Mannat Insulation Engineering',
    'A selection of industrial clients and project references across chemical, pharmaceutical, textile and glass manufacturing sectors.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Projects & Clients"
        crumb="Projects"
        image="/images/proj_x162_1.jpg"
        title="A track record across industry."
        intro="Mannat Insulation Engineering has delivered insulation work for a range of industrial clients. A selection of those references is shown below."
      />

      {/* References */}
      <section className="section-pad-lg bg-offwhite">
        <div className="container-wide">
          <div className="mb-12">
            <div className="eyebrow-row mb-6">
              <span className="rule" />
              <span className="eyebrow">Client References</span>
            </div>
            <h2 className="display-xl text-ink">Who we have worked with.</h2>
          </div>
          <References />
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="section-pad-lg bg-navy">
        <div className="container-wide">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow-row mb-6">
                <span className="rule" />
                <span className="eyebrow">Our Work</span>
              </div>
              <h2 className="display-xl text-white">See the insulation in the field.</h2>
            </div>
            <Reveal>
              <Link to="/gallery" className="ulink shrink-0 text-white hover:text-orange">
                Open the gallery
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
            {galleryImages.slice(0, 4).map((img, i) => (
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
                  <div className="absolute inset-0 bg-navy/20 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
