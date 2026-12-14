import { cn } from '@/lib/cn'

const COLORS = {
  brand: 'bg-brand',
  white: 'bg-white',
}

interface LiveDotProps {
  color?: keyof typeof COLORS
  className?: string
}

/** Small dot with a radar-style ping: means "this is live". */
export function LiveDot({ color = 'brand', className }: LiveDotProps) {
  return (
    <span className={cn('relative flex size-2', className)} aria-hidden>
      <span className={cn('absolute inset-0 animate-ping rounded-full opacity-75 motion-reduce:animate-none', COLORS[color])} />
      <span className={cn('relative size-2 rounded-full', COLORS[color])} />
    </span>
  )
}
