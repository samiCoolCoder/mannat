import { Link } from 'react-router-dom'

type LogoProps = {
  compact?: boolean
  className?: string
}

/**
 * Typographic brand lockup: an "MIE" monogram in brand colours alongside the
 * full company name. The supplied badge is kept as a swappable asset / favicon.
 */
export default function Logo({ compact = false, className = '' }: LogoProps) {
  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="Mannat Insulation Engineering — home">
      <span className="relative grid h-11 w-11 place-items-center border border-orange/70 bg-steel/60 transition-colors duration-300 group-hover:border-orange">
        <span className="absolute inset-0 bg-orange/0 transition-colors duration-300 group-hover:bg-orange/10" />
        <span className="font-display text-base font-bold leading-none tracking-tight text-white">
          M<span className="text-orange">I</span>E
        </span>
        <span className="absolute -bottom-px left-0 h-0.5 w-0 bg-orange transition-all duration-300 group-hover:w-full" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-bold uppercase tracking-[0.12em] text-white">
            Mannat
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-metal">
            Insulation Engineering
          </span>
        </span>
      )}
    </Link>
  )
}
