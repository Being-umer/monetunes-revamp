import { AnimatePresence, motion } from 'framer-motion'
import { CountUp, LiveDot } from '@/components/ui'
import { fadeUp } from '@/lib/motion'
import { HERO_TIMELINE } from '../../hero.timeline'
import { useRoyaltyFeed } from '../../hooks/useRoyaltyFeed'
import { FeedToast } from './FeedToast'
import { FEED, SAMPLE_MATCHES } from './stage.data'

/** A stack of "royalty found" toasts with a running total, like a live scan in progress. */
export function LiveFeed({ className }: { className?: string }) {
  const { visible, total } = useRoyaltyFeed(SAMPLE_MATCHES, {
    visibleCount: FEED.visibleCount,
    intervalMs: FEED.intervalMs,
    startDelayMs: HERO_TIMELINE.feedStart * 1000,
  })

  return (
    <motion.div {...fadeUp(HERO_TIMELINE.sideCards)} className={className}>
      <div className="mb-2.5 flex items-center justify-between px-1 text-white">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]">
          <LiveDot color="white" />
          Live scan
        </span>
        <span className="text-xs text-white/75">
          Found{' '}
          <span className="font-semibold text-white">
            <CountUp to={total} prefix="€" duration={0.9} />
          </span>
        </span>
      </div>

      {/* Fixed height: a new toast pushes the oldest out of the bottom, where it fades away. */}
      <ul className="flex h-[196px] flex-col gap-2 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_80%,transparent)]">
        <AnimatePresence initial={false}>
          {visible.map(({ key, item }) => (
            <FeedToast key={key} match={item} />
          ))}
        </AnimatePresence>
      </ul>

      <p className="px-1 text-[10px] text-white/60">Example matches, for illustration</p>
    </motion.div>
  )
}
