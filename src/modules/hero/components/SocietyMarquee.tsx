import { motion } from 'framer-motion'
import { fadeIn } from '@/lib/motion'
import { MARQUEE_LABEL, MARQUEE_LOGOS } from '../hero.content'
import { HERO_TIMELINE } from '../hero.timeline'

/**
 * Endless strip of society logos. The list is rendered twice and the track
 * slides left by half its width, so the loop has no visible seam.
 */
export function SocietyMarquee() {
  return (
    <motion.div {...fadeIn(HERO_TIMELINE.marquee)} className="pb-10 pt-4 md:pb-14">
      <div className="mb-5 flex items-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-fg-primary/15" />
        <p className="text-center text-[11px] font-medium uppercase tracking-[0.25em] text-fg-muted">
          {MARQUEE_LABEL}
        </p>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-fg-primary/15" />
      </div>

      <div className="mask-fade-x group overflow-hidden">
        <div className="flex w-max animate-marquee will-change-transform group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <LogoList />
          <LogoList isDuplicate />
        </div>
      </div>
    </motion.div>
  )
}

function LogoList({ isDuplicate = false }: { isDuplicate?: boolean }) {
  return (
    <ul className="flex items-center" aria-hidden={isDuplicate || undefined}>
      {MARQUEE_LOGOS.map((logo) => (
        <li
          key={logo.name}
          className="flex h-12 w-[140px] shrink-0 items-center justify-center md:h-16 md:w-[170px]"
        >
          <img
            src={logo.src}
            alt={isDuplicate ? '' : `${logo.name} logo`}
            loading={isDuplicate ? 'lazy' : 'eager'}
            decoding="async"
            className="max-h-full max-w-full object-contain opacity-45 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
          />
        </li>
      ))}
    </ul>
  )
}
