import { Fragment, type ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'
import { EASE_OUT_EXPO } from '@/lib/motion'
import { HEADLINE } from '../hero.content'
import { HERO_TIMELINE } from '../hero.timeline'

const headingVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: HERO_TIMELINE.headline,
      staggerChildren: HERO_TIMELINE.headlineWordStagger,
    },
  },
}

// Each word rises out of its own clipped box, like a mask reveal.
const wordVariants: Variants = {
  hidden: { y: '110%', rotate: 4 },
  visible: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE_OUT_EXPO } },
}

export function HeroHeading() {
  const lastIndex = HEADLINE.length - 1

  return (
    <motion.h1
      variants={headingVariants}
      initial="hidden"
      animate="visible"
      className="text-balance text-[52px] font-extrabold leading-[0.93] tracking-[-0.05em] text-white sm:text-7xl lg:text-[72px] xl:text-[88px]"
    >
      {HEADLINE.map((word, index) => (
        <Fragment key={word.text}>
          <MaskedWord>
            {word.isHighlighted ? <SerifAccent>{word.text}</SerifAccent> : word.text}
            {word.trailing}
          </MaskedWord>
          {index < lastIndex && ' '}
        </Fragment>
      ))}
    </motion.h1>
  )
}

/** Clips a word so it can slide up into view. The padding keeps descenders (y, g) visible. */
function MaskedWord({ children }: { children: ReactNode }) {
  return (
    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] pr-[0.04em] align-top">
      <motion.span variants={wordVariants} className="inline-block origin-bottom-left">
        {children}
      </motion.span>
    </span>
  )
}

/** The highlighted word: brand-red italic serif with a soft glow, a touch larger than the sans text. */
function SerifAccent({ children }: { children: ReactNode }) {
  return (
    <span className="-mr-[0.04em] font-serif text-[1.1em] font-normal italic leading-none tracking-[-0.01em] text-[hsl(351_88%_56%)] [text-shadow:0_0_40px_hsl(var(--accent-brand)/0.45)]">
      {children}
    </span>
  )
}
