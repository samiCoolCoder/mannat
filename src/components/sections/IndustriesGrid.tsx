import Reveal from '../Reveal'
import { industries } from '../../data/site'

// Asymmetric editorial bento — varied tile sizes, no identical squares.
const cells = [
  'col-span-2 lg:col-span-2 lg:row-span-2',
  'col-span-1 lg:col-span-2',
  'col-span-1',
  'col-span-1',
  'col-span-1 lg:col-span-2',
  'col-span-2 lg:col-span-2',
]

export default function IndustriesGrid() {
  return (
    <div className="grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[200px] lg:auto-rows-[220px] lg:grid-cols-4 lg:gap-5">
      {industries.map((ind, i) => (
        <Reveal key={ind.name} delay={(i % 3) * 0.08} className={cells[i] ?? 'col-span-1'}>
          <div className="group relative h-full w-full overflow-hidden">
            <img
              src={ind.image}
              alt={ind.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
            <div className="absolute inset-0 bg-orange/0 transition-colors duration-500 group-hover:bg-orange/10" />

            <span className="absolute left-5 top-4 font-mono text-[11px] tracking-[0.2em] text-white/55">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">{ind.name}</h3>
              <div className="mt-2 h-px w-8 bg-orange transition-all duration-500 group-hover:w-14" />
              <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-metal opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100">
                {ind.blurb}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
