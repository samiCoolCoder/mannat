import { usePageMeta } from '../components/usePageMeta'
import PageHeader from '../components/PageHeader'
import IndustriesGrid from '../components/sections/IndustriesGrid'
import CtaBand from '../components/sections/CtaBand'

export default function Industries() {
  usePageMeta(
    'Industries We Serve — Mannat Insulation Engineering',
    'Insulation solutions for pharmaceutical, chemical, petrochemical, glass manufacturing, textile and industrial manufacturing sectors.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Industries We Serve"
        crumb="Industries"
        image="/images/proj_x159_1.jpg"
        title="Built for demanding sectors."
        intro="We bring the same engineering discipline to every sector — matching insulation systems to the processes, media and conditions each industry runs. Our solutions are customised, so if your sector isn't shown here, talk to us about your specific application."
      />

      <section className="section-pad-lg bg-navy">
        <div className="container-wide">
          <IndustriesGrid />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
