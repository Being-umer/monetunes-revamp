import { motion } from 'framer-motion'
import { ArrowRightIcon } from '@/components/icons'
import { LINKS } from '@/config/site'
import { fadeUp } from '@/lib/motion'
import { HERO_TIMELINE } from '../hero.timeline'

/** Secondary call to action for labels, publishers and managers. */
export function DemoPrompt() {
  return (
    <motion.p {...fadeUp(HERO_TIMELINE.demoPrompt)} className="mt-8 text-sm text-white/55">
      Label, publisher or manager?{' '}
      <a
        href={LINKS.bookDemo}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-1 font-semibold text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-brand"
      >
        Book a demo
        <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </a>
    </motion.p>
  )
}
