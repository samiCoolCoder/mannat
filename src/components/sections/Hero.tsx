import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { heroImage } from '../../data/site'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

const meta = [
  { k: 'Established', v: '2019' },
  { k: 'Skilled crew', v: '150' },
  { k: 'Disciplines', v: 'Hot · Cold · Acoustic · HVAC' },
]

export default function Hero() {
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 800], [0, 140])
  const textY = useTransform(scrollY, [0, 800], [0, 60])

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-navy">
      {/* Parallax photographic background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10 h-[118%] w-full">
        <img
          src={heroImage}
          alt="Industrial facility with insulated stainless-steel pipelines"
          className="h-full w-full animate-kenburns object-cover"
        />
      </motion.div>

      {/* Left-weighted cinematic grading (restrained — no all-over overlay) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/75 to-navy/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-transparent to-navy/40" />

      {/* Content */}
      <motion.div style={{ y: textY }} className="container-wide relative w-full pb-40 pt-32">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl">
          <motion.div variants={item} className="eyebrow-row mb-8">
            <span className="rule" />
            <span className="eyebrow">Industrial Insulation Engineers &amp; Contractors</span>
          </motion.div>

          <motion.h1 variants={item} className="display-hero uppercase text-white">
            Engineered
            <br className="hidden sm:block" /> for extremes.
            <br />
            <span className="text-orange">Built for performance.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-9 max-w-xl text-pretty text-base leading-relaxed text-metal sm:text-lg"
          >
            Dependable thermal, acoustic and industrial insulation — delivered with engineering
            expertise, skilled manpower and solutions shaped around each site.
          </motion.p>

          <motion.div variants={item} className="mt-11 flex flex-wrap items-center gap-x-9 gap-y-5">
            <Link to="/services" className="btn-primary">
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="ulink text-white hover:text-orange">
              Request a consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Editorial meta strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute inset-x-0 bottom-0 border-t border-white/10"
      >
        <div className="container-wide flex items-stretch">
          <div className="grid flex-1 grid-cols-1 sm:grid-cols-3">
            {meta.map((m, i) => (
              <div
                key={m.k}
                className={`py-5 sm:py-6 ${i > 0 ? 'sm:border-l sm:border-white/10 sm:pl-8' : ''} ${
                  i === 0 ? '' : 'hidden sm:block'
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-metal">{m.k}</p>
                <p className="mt-1.5 font-display text-sm font-semibold text-white">{m.v}</p>
              </div>
            ))}
          </div>
          <div className="hidden items-center gap-3 border-l border-white/10 pl-8 lg:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-metal">Scroll</span>
            <span className="relative flex h-9 w-5 justify-center rounded-full border border-white/25 pt-1.5">
              <span className="h-1.5 w-1 rounded-full bg-orange animate-scroll-dot" />
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
