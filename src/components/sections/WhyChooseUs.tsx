import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../Reveal'
import { Icon } from '../Icon'
import { whyChooseUs } from '../../data/site'

export default function WhyChooseUs({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const light = tone === 'light'
  const t = {
    section: light ? 'bg-offwhite' : 'bg-steel',
    heading: light ? 'text-ink' : 'text-white',
    intro: light ? 'text-ink/70' : 'text-metal',
    rule: light ? 'border-ink/15' : 'border-white/10',
    num: light ? 'text-ink/35' : 'text-metal',
    title: light ? 'text-ink' : 'text-white',
    text: light ? 'text-ink/60' : 'text-metal',
  }

  return (
    <section className={`section-pad-lg ${t.section}`}>
      <div className="container-wide grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="eyebrow-row mb-6">
              <span className="rule" />
              <span className="eyebrow">Why Choose Us</span>
            </div>
            <h2 className={`display-lg ${t.heading}`}>
              Your industrial project. Our engineering commitment.
            </h2>
            <p className={`mt-6 max-w-md text-[15px] leading-relaxed ${t.intro}`}>
              Solution-based insulation designed for India's varied climates and demanding industrial
              environments — backed by experience, skilled manpower and strict quality and safety
              protocols.
            </p>
            <Link to="/contact" className="btn-primary mt-8">
              Request a Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className={`border-t ${t.rule}`}>
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.05}>
                <li className={`flex items-start gap-5 border-b ${t.rule} py-6`}>
                  <span className={`pt-1 font-mono text-[11px] tabular-nums ${t.num}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-0.5 text-orange">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className={`font-display text-lg font-semibold ${t.title}`}>{item.title}</h3>
                    <p className={`mt-1.5 text-sm leading-relaxed ${t.text}`}>{item.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
