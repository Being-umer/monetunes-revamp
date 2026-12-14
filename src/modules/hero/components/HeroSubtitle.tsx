import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/motion'
import { SUBTITLE } from '../hero.content'
import { HERO_TIMELINE } from '../hero.timeline'

export function HeroSubtitle() {
  return (
    <motion.p
      {...fadeUp(HERO_TIMELINE.subtitle)}
      className="mx-auto mt-7 max-w-[52ch] text-base leading-relaxed text-white/70 sm:text-lg"
    >
      {SUBTITLE}
    </motion.p>
  )
}
