import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

type Props = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  crumb: string
  image?: string
}

export default function PageHeader({ eyebrow, title, intro, crumb, image }: Props) {
  return (
    <section className="relative isolate flex min-h-[58vh] items-end overflow-hidden bg-navy pt-32">
      {image ? (
        <>
          <div className="absolute inset-0 -z-10">
            <img src={image} alt="" className="h-full w-full animate-kenburns object-cover" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-transparent to-navy/50" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
      )}

      <div className="container-wide relative w-full pb-16 lg:pb-20">
        <nav className="mb-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-metal">
          <Link to="/" className="transition-colors hover:text-orange">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/30" />
          <span className="text-white">{crumb}</span>
        </nav>

        {eyebrow && (
          <div className="eyebrow-row mb-6">
            <span className="rule" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="display-xl max-w-4xl text-white"
        >
          {title}
        </motion.h1>

        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-metal sm:text-lg"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  )
}
