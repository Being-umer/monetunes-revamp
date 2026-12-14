import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '@/lib/motion'
import type { RoyaltyMatch } from './stage.data'

/** One "royalty found" notification. `layout` lets older toasts glide down as new ones arrive. */
export function FeedToast({ match }: { match: RoyaltyMatch }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.96 }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-neutral-950/85 p-2.5 pr-3.5 text-white shadow-xl shadow-black/40 backdrop-blur-xl"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06]">
        <img
          src={match.logo}
          alt=""
          style={{ width: `${match.logoScale * 100}%` }}
          className="h-auto brightness-0 invert"
        />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{match.society}</p>
        <p className="truncate text-xs text-white/55">
          {match.country} · {match.kind}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-sm font-semibold tabular-nums">
          +€{match.amount.toLocaleString('en-US')}
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[hsl(351_100%_68%)]">
          Found
        </p>
      </div>
    </motion.li>
  )
}
