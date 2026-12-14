import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../Reveal'
import { services } from '../../data/site'

/**
 * Editorial, alternating service rows — large photography + oversized index
 * numbers and typography, separated by hairlines. No card grid.
 */
export default function ServicesGrid() {
  return (
    <div>
      {services.map((s, i) => {
        const flip = i % 2 === 1
        return (
          <Reveal key={s.slug}>
            <Link
              to={`/services/${s.slug}`}
              className="group grid items-center gap-8 border-t border-white/10 py-12 first:border-t-0 lg:grid-cols-12 lg:gap-14 lg:py-16"
            >
              {/* Image */}
              <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className={`lg:col-span-5 ${flip ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
                <div className="flex items-baseline gap-5">
                  <span className="font-display text-5xl font-bold leading-none text-white/15 transition-colors duration-500 group-hover:text-orange/40">
                    {s.number}
                  </span>
                  <span className="h-px flex-1 bg-white/15 transition-colors duration-500 group-hover:bg-orange/50" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-metal">Service</span>
                </div>

                <h3 className="mt-5 display-lg text-white transition-colors duration-300 group-hover:text-orange">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-metal">{s.short}</p>

                <p className="mt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-white/45">
                  {s.applications.slice(0, 4).join('  ·  ')}
                  {s.applications.length > 4 ? `  ·  +${s.applications.length - 4}` : ''}
                </p>

                <span className="ulink mt-8 text-white group-hover:text-orange">
                  Explore service
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        )
      })}
    </div>
  )
}
