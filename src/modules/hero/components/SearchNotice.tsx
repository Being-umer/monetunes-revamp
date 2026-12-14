import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRightIcon } from '@/components/icons'
import { LINKS } from '@/config/site'

interface SearchNoticeProps {
  isVisible: boolean
  query: string
}

/** Shown after a search: this demo hands off to the live calculator. */
export function SearchNotice({ isVisible, query }: SearchNoticeProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative z-20 overflow-hidden"
        >
          <p className="mt-3 rounded-2xl border border-white/10 bg-neutral-950/80 p-4 text-sm leading-relaxed text-white/75 backdrop-blur-xl">
            This demo stops here. On monetunes.com we would now estimate the royalties for{' '}
            <span className="font-semibold text-white">“{query}”</span>.{' '}
            <a
              href={LINKS.royaltyCalculator}
              className="group inline-flex items-center gap-1 font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              Try the live calculator
              <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
