import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** The brand's highlighted word: red italic serif with a soft glow, a touch larger than the sans text. */
export function SerifAccent({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'font-serif text-[1.1em] font-normal italic leading-none tracking-[-0.01em] text-[hsl(351_88%_56%)]',
        '[text-shadow:0_0_40px_hsl(var(--accent-brand)/0.45)]',
        className,
      )}
    >
      {children}
    </span>
  )
}
