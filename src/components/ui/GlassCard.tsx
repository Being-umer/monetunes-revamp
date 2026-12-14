import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/** Dark frosted-glass panel: reads well on red and on black. */
export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-neutral-950/75 p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-xl',
        className,
      )}
      {...props}
    />
  )
}
