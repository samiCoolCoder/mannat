import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import type { Stat as StatType } from '../data/site'

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export default function Stat({ stat }: { stat: StatType }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [n, setN] = useState(stat.count ? 0 : stat.value)

  useEffect(() => {
    if (!inView || !stat.count) return
    let raf = 0
    const dur = 1700
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      setN(Math.round(stat.value * easeOut(p)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, stat.count, stat.value])

  const shown = stat.display ?? (stat.count ? n.toString() : stat.value.toString())

  return (
    <div ref={ref} className="relative">
      <div className="flex items-start font-mono text-5xl font-semibold leading-none text-white sm:text-6xl lg:text-7xl">
        <span className="tabular-nums">{shown}</span>
        {stat.suffix && <span className="text-orange">{stat.suffix}</span>}
      </div>
      <div className="mt-5 h-px w-12 bg-orange" />
      <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-metal">{stat.label}</p>
    </div>
  )
}
