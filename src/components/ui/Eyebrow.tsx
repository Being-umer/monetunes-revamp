import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/** Small uppercase label above a section headline, with a short red rule. */
export function Eyebrow({ className, children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/60',
        className,
      )}
      {...props}
    >
      <span className="h-px w-8 bg-brand" />
      {children}
    </p>
  )
}
