import { Link } from 'react-router-dom'
import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { WhatsAppIcon } from './WhatsAppButton'
import { company, navItems, services } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0c1521]">
      <div className="container-wide py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-7 max-w-sm text-[15px] leading-relaxed text-metal">
              Industrial insulation engineers and contractors delivering thermal, acoustic and
              thermo-acoustic insulation, HVAC/AC ducting and specialised applications — with
              material supply and skilled on-site application.
            </p>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 text-metal transition-colors hover:text-[#25D366]"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">WhatsApp us</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">Navigate</h4>
            <ul className="mt-6 space-y-3.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-metal transition-colors hover:text-orange">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">Services</h4>
            <ul className="mt-6 space-y-3.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="text-sm text-metal transition-colors hover:text-orange"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">Contact</h4>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="group flex items-start gap-3 text-sm text-metal transition-colors hover:text-orange"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  <span className="break-all">{company.email}</span>
                </a>
              </li>
              {company.phones.map((p) => (
                <li key={p}>
                  <a
                    href={`tel:${p.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 font-mono text-sm text-metal transition-colors hover:text-orange"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-orange" />
                    {p}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <Link to="/contact" className="ulink text-white hover:text-orange">
                  Request a quote
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized editorial wordmark — slow sliding marquee */}
      <div aria-hidden="true" className="select-none overflow-hidden border-t border-white/10 pt-8">
        <div className="marquee-track">
          {[0, 1].map((d) => (
            <span
              key={d}
              className="whitespace-nowrap pr-[0.25em] font-display text-[13vw] font-bold uppercase leading-none tracking-[-0.03em] text-white/[0.04]"
            >
              Mannat Insulation Engineering&nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[11px] tracking-wide text-white/40">
            © {year} {company.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wide text-white/40">
            Established {company.established} · Founder {company.founder}
          </p>
        </div>
      </div>
    </footer>
  )
}
