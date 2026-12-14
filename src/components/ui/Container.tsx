import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/** Centres content at the site's max width with consistent side padding. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-7xl px-6', className)} {...props} />
}
