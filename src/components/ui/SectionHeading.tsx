import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Eyebrow } from './Eyebrow'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  lead?: string
  align?: 'left' | 'center'
  id?: string
  className?: string
}

/**
 * Eyebrow, big headline and an optional lead line.
 * Each part carries data-reveal, so a parent using useReveal fades them in one after another.
 */
export function SectionHeading({ eyebrow, title, lead, align = 'left', id, className }: SectionHeadingProps) {
  const isCentered = align === 'center'

  return (
    <div className={cn(isCentered && 'mx-auto text-center', className)}>
      <Eyebrow data-reveal className={cn(isCentered && 'justify-center')}>
        {eyebrow}
      </Eyebrow>
      <h2
        id={id}
        data-reveal="0.1"
        className="mt-6 text-balance text-4xl font-extrabold leading-[1] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {lead && (
        <p
          data-reveal="0.2"
          className={cn('mt-6 max-w-[48ch] text-lg leading-relaxed text-white/65', isCentered && 'mx-auto')}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
