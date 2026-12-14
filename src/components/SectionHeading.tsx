import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
  className = '',
}: Props) {
  const centered = align === 'center'
  return (
    <Reveal
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <div className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-orange" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-ink' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 text-base leading-relaxed sm:text-lg ${
            light ? 'text-ink/70' : 'text-metal'
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  )
}
