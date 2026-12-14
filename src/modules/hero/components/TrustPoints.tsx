import { motion } from 'framer-motion'
import { CheckIcon } from '@/components/icons'
import { fadeUp } from '@/lib/motion'
import { TRUST_POINTS } from '../hero.content'
import { HERO_TIMELINE } from '../hero.timeline'

/** "No subscription · No upfront fee · …" reassurance row under the search. */
export function TrustPoints() {
  return (
    <motion.ul
      {...fadeUp(HERO_TIMELINE.trustPoints)}
      className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2"
    >
      {TRUST_POINTS.map((point) => (
        <li key={point} className="flex items-center gap-2 text-sm font-medium text-white/75">
          <span className="grid size-[18px] place-items-center rounded-full bg-brand/20 text-[hsl(351_100%_70%)]">
            <CheckIcon className="size-2.5" />
          </span>
          {point}
        </li>
      ))}
    </motion.ul>
  )
}
