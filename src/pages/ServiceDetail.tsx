import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, ArrowLeft, ArrowUpRight, Info } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBand from '../components/sections/CtaBand'
import { Icon } from '../components/Icon'
import { services } from '../data/site'

export default function ServiceDetail() {
  const { slug } = useParams()
  const index = services.findIndex((s) => s.slug === slug)
  const service = services[index]

  usePageMeta(
    service ? `${service.title} — Mannat Insulation Engineering` : 'Service — Mannat Insulation Engineering',
    service?.short,
  )

  if (!service) return <Navigate to="/services" replace />

  const prev = services[(index - 1 + services.length) % services.length]
  const next = services[(index + 1) % services.length]
  const [lead, ...rest] = service.intro

  return (
    <>
      <PageHeader
        eyebrow={`Service ${service.number}`}
        crumb={service.title}
        image={service.image}
        title={service.title}
        intro={service.short}
      />

      {/* Lead */}
      <section className="section-pad bg-navy">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center bg-orange text-navy">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-mono text-sm tracking-[0.2em] text-orange">
                    {service.number} / {service.title}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-xl leading-relaxed text-white/90 sm:text-2xl">{lead}</p>
                <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-metal sm:text-base">
                  {rest.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </Reveal>

              {service.note && (
                <Reveal delay={0.15}>
                  <div className="mt-8 flex items-start gap-3 border-l-2 border-orange pl-5">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                    <p className="text-sm leading-relaxed text-metal">{service.note}</p>
                  </div>
                </Reveal>
              )}
            </div>

            <div className="lg:col-span-4">
              <Reveal delay={0.1}>
                <div className="lg:sticky lg:top-28">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-metal">At a glance</p>
                  <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
                    <div className="flex items-center justify-between py-4">
                      <dt className="text-sm text-metal">Discipline</dt>
                      <dd className="font-display text-sm font-semibold text-white">{service.title}</dd>
                    </div>
                    <div className="flex items-center justify-between py-4">
                      <dt className="text-sm text-metal">Scope</dt>
                      <dd className="font-display text-sm font-semibold text-white">Supply &amp; application</dd>
                    </div>
                    <div className="flex items-center justify-between py-4">
                      <dt className="text-sm text-metal">Materials</dt>
                      <dd className="font-display text-sm font-semibold text-white">{service.materials.length} systems</dd>
                    </div>
                  </dl>
                  <Link to="/contact" className="btn-primary mt-7 w-full justify-center">
                    Enquire about {service.title}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Full-width project image */}
          <Reveal delay={0.1}>
            <div className="mt-16 aspect-[21/9] overflow-hidden">
              <img src={service.image} alt={service.title} className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>

          {/* Materials & applications — typographic */}
          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <div className="eyebrow-row mb-7">
                <span className="rule" />
                <span className="eyebrow">Materials</span>
              </div>
              <ul className="grid border-t border-white/10 sm:grid-cols-2 sm:gap-x-10">
                {service.materials.map((m, i) => (
                  <li
                    key={m}
                    className="flex items-baseline gap-4 border-b border-white/10 py-3.5 text-[15px] text-white/90"
                  >
                    <span className="font-mono text-[11px] text-orange">{String(i + 1).padStart(2, '0')}</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="eyebrow-row mb-7">
                <span className="rule" />
                <span className="eyebrow">Applications</span>
              </div>
              <ul className="flex flex-col gap-3.5">
                {service.applications.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[15px] text-white/90">
                    <span className="h-1.5 w-1.5 rotate-45 bg-orange" />
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Prev / next */}
          <div className="mt-20 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2">
            <Link to={`/services/${prev.slug}`} className="group flex items-center gap-4">
              <ArrowLeft className="h-5 w-5 shrink-0 text-orange transition-transform duration-300 group-hover:-translate-x-1" />
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-metal">Previous</span>
                <span className="mt-1 block font-display text-lg font-semibold text-white transition-colors group-hover:text-orange">
                  {prev.title}
                </span>
              </span>
            </Link>
            <Link
              to={`/services/${next.slug}`}
              className="group flex items-center justify-end gap-4 text-right sm:border-l sm:border-white/10"
            >
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-metal">Next</span>
                <span className="mt-1 block font-display text-lg font-semibold text-white transition-colors group-hover:text-orange">
                  {next.title}
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-orange transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
