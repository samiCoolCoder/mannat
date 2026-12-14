import Reveal from '../Reveal'

const stages = [
  { n: '01', title: 'Assess & Design', text: 'We study the duty, media and site conditions to select the right system, grade and thickness.' },
  { n: '02', title: 'Supply Materials', text: 'We provide the insulation materials alongside the application — a single point of delivery.' },
  { n: '03', title: 'Skilled Application', text: 'Trained manpower applies and clads the insulation to a clean, durable finish.' },
  { n: '04', title: 'Quality & HSE', text: 'Work follows our quality protocols and Health, Safety & Environment policy throughout.' },
]

type Tone = 'light' | 'dark'

export default function HowWeWork({ tone = 'light' }: { tone?: Tone }) {
  const light = tone === 'light'
  const t = {
    section: light ? 'bg-offwhite' : 'bg-steel',
    heading: light ? 'text-ink' : 'text-white',
    num: light ? 'text-ink/[0.08]' : 'text-white/[0.07]',
    title: light ? 'text-ink' : 'text-white',
    text: light ? 'text-ink/60' : 'text-metal',
    line: light ? 'bg-ink/15' : 'bg-white/15',
    node: light ? 'border-ink/20 bg-offwhite' : 'border-white/20 bg-steel',
  }

  return (
    <section className={`section-pad-lg ${t.section}`}>
      <div className="container-wide">
        <div className="eyebrow-row mb-6">
          <span className="rule" />
          <span className="eyebrow">How We Work</span>
        </div>
        <h2 className={`display-lg max-w-2xl ${t.heading}`}>One partner, from design to finish.</h2>

        <div className="relative mt-16">
          {/* horizontal connector */}
          <div className={`absolute left-0 right-0 top-6 hidden h-px lg:block ${t.line}`} />
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((st, i) => (
              <Reveal key={st.n} delay={i * 0.1} className="relative">
                <span className={`relative z-10 flex h-12 w-12 items-center justify-center border ${t.node}`}>
                  <span className="h-2 w-2 bg-orange" />
                </span>
                <span className={`mt-5 block numeral ${t.num}`}>{st.n}</span>
                <h3 className={`-mt-2 font-display text-xl font-semibold ${t.title}`}>{st.title}</h3>
                <p className={`mt-3 max-w-xs text-sm leading-relaxed ${t.text}`}>{st.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
