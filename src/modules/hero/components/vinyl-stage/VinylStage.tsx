import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { EASE_OUT_EXPO } from '@/lib/motion'
import { HERO_TIMELINE } from '../../hero.timeline'
import { AlbumSleeve } from './AlbumSleeve'
import { LiveFeed } from './LiveFeed'
import { STAGE_ARIA_LABEL } from './stage.data'
import { Vinyl } from './Vinyl'

/**
 * Product shot: an album sleeve with the record sliding out of it, plus a
 * live feed of royalty matches. On desktop the feed overlaps the record's
 * lower-right edge; on small screens it sits underneath.
 */
export function VinylStage({ className }: { className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div role="img" aria-label={STAGE_ARIA_LABEL} className="relative aspect-[6/5] w-full">
        {/* The record starts hidden behind the sleeve, then slides out to the right. */}
        <motion.div
          className="absolute left-[34%] top-[9%] aspect-square w-[64%]"
          initial={{ x: '-50%', opacity: 0 }}
          animate={{ x: '0%', opacity: 1 }}
          transition={{
            x: { duration: 1.6, ease: EASE_OUT_EXPO, delay: HERO_TIMELINE.vinylSlideOut },
            opacity: { duration: 0.3, delay: HERO_TIMELINE.vinylSlideOut },
          }}
        >
          <Vinyl className="absolute inset-0" />
        </motion.div>

        <motion.div
          className="absolute left-0 top-[7%] aspect-square w-[64%]"
          initial={{ opacity: 0, y: 30, rotate: -8 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay: HERO_TIMELINE.sleeve }}
        >
          <AlbumSleeve className="relative size-full" />
        </motion.div>
      </div>

      <LiveFeed className="relative z-10 mx-auto -mt-4 w-full max-w-[340px] lg:absolute lg:-bottom-[10%] lg:-right-[2%] lg:mt-0 lg:w-[300px]" />
    </div>
  )
}
