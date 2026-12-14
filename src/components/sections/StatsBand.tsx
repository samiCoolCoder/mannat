import Reveal from '../Reveal'
import Stat from '../Stat'
import { stats } from '../../data/site'

export default function StatsBand() {
  return (
    <section className="border-y border-white/10 bg-steel">
      <div className="container-wide py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-3 sm:gap-10">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.12}>
              <div className={i > 0 ? 'sm:border-l sm:border-white/10 sm:pl-10' : ''}>
                <Stat stat={stat} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
