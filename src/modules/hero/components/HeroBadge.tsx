import { motion } from 'framer-motion'
import { ArrowRightIcon } from '@/components/icons'
import { LiveDot } from '@/components/ui'
import { LINKS } from '@/config/site'
import { fadeUp } from '@/lib/motion'
import { BADGE } from '../hero.content'
import { HERO_TIMELINE } from '../hero.timeline'

/** Small announcement pill above the headline. */
export function HeroBadge() {
  return (
    <motion.a
      {...fadeUp(HERO_TIMELINE.badge, 10)}
      href={LINKS.royaltyCalculator}
      className="group mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-black/15 py-1 pl-1 pr-3.5 text-xs font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-black/25"
    >
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-semibold text-brand">
        <LiveDot />
        {BADGE.tag}
      </span>
      <span className="min-w-0 truncate">{BADGE.text}</span>
      <ArrowRightIcon className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
    </motion.a>
  )
}
