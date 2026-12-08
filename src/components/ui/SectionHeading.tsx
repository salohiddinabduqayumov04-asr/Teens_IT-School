import type { ReactNode } from 'react'
import { Sparkles } from 'lucide-react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <Reveal
      className={`${centered ? 'mx-auto flex flex-col items-center text-center' : ''} ${className}`}
    >
      <span className="eyebrow">
        <Sparkles aria-hidden="true" size={14} strokeWidth={2.2} />
        {eyebrow}
      </span>
      <h2 className="section-title mt-5 max-w-3xl text-balance">{title}</h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-pretty text-base leading-relaxed text-soft sm:text-lg ${centered ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
