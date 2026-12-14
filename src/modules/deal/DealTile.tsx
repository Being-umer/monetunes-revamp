import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { DealPoint } from './deal.content'

interface DealTileProps {
  point: DealPoint
  /** Small icon in the top-right corner. */
  icon?: ReactNode
  /** The red hero tile. */
  isHighlighted?: boolean
  /** Bigger value text, for the wide tiles. */
  isLarge?: boolean
  /** Full-width strip: value, visual and note side by side (from the sm breakpoint). */
  isRow?: boolean
  className?: string
  /** A small visual that explains the term (bar, months, timeline). */
  children?: ReactNode
}

/** One term of the deal: value, label, an optional visual and a short note. */
export function DealTile({ point, icon, isHighlighted, isLarge, isRow, className, children }: DealTileProps) {
  return (
    <article
      data-deal-tile
      className={cn(
        'relative flex flex-col overflow-hidden rounded-3xl border p-5 sm:p-6',
        isRow && 'sm:flex-row sm:items-center sm:gap-8',
        isHighlighted
          ? 'border-white/15 bg-[linear-gradient(150deg,hsl(351_80%_50%),hsl(347_85%_24%))] shadow-[0_30px_80px_-30px_hsl(var(--accent-brand)/0.9)]'
          : 'border-white/10 bg-[linear-gradient(180deg,rgb(255_255_255/0.06),rgb(255_255_255/0.015))]',
        className,
      )}
    >
      {/* A faint record-groove pattern in the corner of the hero tile. */}
      {isHighlighted && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(circle_at_100%_0%,rgb(255_255_255/0.07)_0_1px,transparent_1px_14px)]"
        />
      )}

      <div className={cn('relative', isRow && 'sm:shrink-0')}>
        <div className="flex items-start justify-between gap-3">
          <p
            className={cn(
              'font-extrabold leading-none tracking-[-0.045em] text-white',
              isHighlighted ? 'text-7xl' : isLarge ? 'text-5xl' : 'text-[28px]',
            )}
          >
            {point.count ? (
              <>
                <span data-count>{point.count.to}</span>
                {point.count.suffix}
              </>
            ) : (
              point.value
            )}
          </p>
          {icon && (
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white/80">
              {icon}
            </span>
          )}
        </div>
        <p className={cn('mt-2 text-sm font-semibold', isHighlighted ? 'text-white' : 'text-white/80')}>
          {point.label}
        </p>
      </div>

      {children && <div className={cn('relative mt-5', isRow && 'sm:mt-0 sm:flex-1')}>{children}</div>}

      <p
        className={cn(
          'relative mt-auto pt-5 text-[13px] leading-relaxed',
          isHighlighted ? 'text-white/80' : 'text-white/55',
          isRow && 'sm:mt-0 sm:max-w-[26ch] sm:pt-0',
        )}
      >
        {point.note}
      </p>
    </article>
  )
}
