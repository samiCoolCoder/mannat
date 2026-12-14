import { usePageMeta } from '../components/usePageMeta'
import PageHeader from '../components/PageHeader'
import ServicesGrid from '../components/sections/ServicesGrid'
import HowWeWork from '../components/sections/HowWeWork'
import CtaBand from '../components/sections/CtaBand'

export default function Services() {
  usePageMeta(
    'Services — Mannat Insulation Engineering',
    'Hot insulation, cold insulation, acoustic insulation and HVAC/AC ducting — with material supply and skilled on-site application for industrial facilities.',
  )

  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        crumb="Services"
        image="/images/svc-duct-hall.jpg"
        title="Industrial insulation, end to end."
        intro="Four core disciplines — hot, cold, acoustic and HVAC ducting — delivered with the materials, engineering and manpower to see each project through."
      />

      <section className="section-pad-lg bg-navy">
        <div className="container-wide">
          <ServicesGrid />
        </div>
      </section>

      <HowWeWork tone="light" />

      <CtaBand />
    </>
  )
}
