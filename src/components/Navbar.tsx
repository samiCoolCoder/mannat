import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import Logo from './Logo'
import { company, navItems } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || pathname !== '/'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-navy/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      {/* hairline only when solid */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10 transition-opacity duration-500 ${
          solid ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <nav className="container-wide relative flex h-20 items-center justify-between gap-4 lg:h-24">
        <Logo />

        {/* Centered desktop nav */}
        <ul className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-metal hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-orange transition-all duration-300 group-hover:w-full ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Quote CTA */}
        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 whitespace-nowrap border border-white/25 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-orange hover:bg-orange hover:text-navy"
          >
            Request a Quote
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
        >
          <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="block h-0.5 w-7 bg-white" />
          <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="block h-0.5 w-7 bg-white" />
          <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="block h-0.5 w-7 bg-white" />
        </button>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-navy lg:hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 pb-10 pt-28">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                    className="border-b border-white/10"
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-baseline justify-between py-5 ${isActive ? 'text-orange' : 'text-white'}`
                      }
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-metal">{String(i + 1).padStart(2, '0')}</span>
                        <span className="font-display text-3xl font-semibold tracking-tight">{item.label}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-metal" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-10 space-y-6"
              >
                <Link to="/contact" className="btn-primary w-full">
                  Request a Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <div className="space-y-3">
                  {company.phones.slice(0, 2).map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, '')}`}
                      className="flex items-center gap-3 font-mono text-sm text-metal transition-colors hover:text-orange"
                    >
                      <Phone className="h-4 w-4 text-orange" />
                      {p}
                    </a>
                  ))}
                  <a
                    href={`mailto:${company.email}`}
                    className="block break-all font-mono text-sm text-metal transition-colors hover:text-orange"
                  >
                    {company.email}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
