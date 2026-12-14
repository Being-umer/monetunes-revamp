import { motion } from 'framer-motion'
import { useMediaQuery, useScaleToFit } from '@/hooks'
import { EASE_OUT_EXPO } from '@/lib/motion'
import { HERO_TIMELINE } from '../../hero.timeline'
import { ScanWindow } from './ScanWindow'
import { STAGE_ARIA_LABEL } from './stage.data'
import { StatementCard } from './StatementCard'
import { Vinyl } from '@/components/visuals'

/** The wide composition is designed at this size, then scaled down to fit narrower screens. */
const DESIGN = { width: 1120, height: 500 }

const enter = (delay: number) => ({ duration: 1.6, ease: EASE_OUT_EXPO, delay })

/**
 * The product shot under the headline: a record rising in the middle, an example
 * statement on the left and a live scan window on the right.
 *
 * Two layers per object: the outer div is moved by GSAP on scroll (data-parallax),
 * the inner motion.div plays the entrance. Keeping them apart means the two
 * animations never fight over the same transform.
 */
export function HeroStage({ className }: { className?: string }) {
  const isWide = useMediaQuery('(min-width: 768px)')

  return (
    <div role="img" aria-label={STAGE_ARIA_LABEL} className={className}>
      {isWide ? <WideStage /> : <CompactStage />}
    </div>
  )
}

function WideStage() {
  const { ref, scale } = useScaleToFit<HTMLDivElement>(DESIGN.width)

  return (
    // Clipped at the bottom only, so the record sinks out of view while the cards can still drift sideways.
    <div ref={ref} style={{ height: DESIGN.height * scale }} className="relative w-full [clip-path:inset(-50vh_-100vw_0_-100vw)]">
      <div
        style={{ width: DESIGN.width, height: DESIGN.height, transform: `translateX(-50%) scale(${scale})` }}
        className="absolute left-1/2 top-0 origin-top"
      >
        <div className="absolute left-1/2 top-[30px] h-[400px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(213_26_54/0.45),transparent)]" />

        {/* The mask fades the record's lower half into whatever is behind it, with no hard edge. */}
        <div
          data-parallax="record"
          className="absolute left-[300px] top-[36px] size-[520px] [mask-image:linear-gradient(to_bottom,#000_55%,transparent_88%)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(HERO_TIMELINE.record)}
            className="size-full"
          >
            <Vinyl className="relative size-full" />
          </motion.div>
        </div>

        <div data-parallax="left" className="absolute left-[24px] top-[92px] z-20 w-[330px]">
          <motion.div
            initial={{ opacity: 0, x: -80, rotate: -16 }}
            animate={{ opacity: 1, x: 0, rotate: -7 }}
            transition={enter(HERO_TIMELINE.statement)}
          >
            <StatementCard />
          </motion.div>
        </div>

        <div data-parallax="right" className="absolute right-[20px] top-[64px] z-20 w-[340px]">
          <motion.div
            initial={{ opacity: 0, x: 80, rotate: 14 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            transition={enter(HERO_TIMELINE.sideCards)}
          >
            <ScanWindow />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/** Phones: the record with the scan window overlapping its lower half. */
function CompactStage() {
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="absolute left-1/2 top-[10%] h-[60%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(213_26_54/0.4),transparent)]" />
      <div data-parallax="record" className="relative mx-auto aspect-square w-[86%]">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={enter(HERO_TIMELINE.record)}
          className="size-full"
        >
          <Vinyl className="relative size-full" />
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enter(HERO_TIMELINE.sideCards)}
        className="relative z-10 -mt-[40%]"
      >
        <ScanWindow />
      </motion.div>
    </div>
  )
}
