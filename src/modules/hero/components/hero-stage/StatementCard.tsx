import { motion } from 'framer-motion'
import markUrl from '@/assets/brand/monetunes-mark.png'
import { CheckIcon } from '@/components/icons'
import { EASE_OUT_EXPO } from '@/lib/motion'
import { HERO_TIMELINE } from '../../hero.timeline'
import { STATEMENT_BARS } from './stage.data'

const MAX_AMOUNT = Math.max(...STATEMENT_BARS.map((bar) => bar.amount))

/** A white paper-like royalty statement: the total found and a small chart per country. */
export function StatementCard() {
  return (
    <div className="rounded-[22px] bg-white p-6 text-neutral-950 shadow-[0_40px_90px_-20px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-3">
        <img src={markUrl} alt="" className="size-8" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">Royalty statement</p>
          <p className="text-xs text-neutral-500">Example data</p>
        </div>
        <span className="ml-auto rounded-full bg-[#fde8eb] px-2.5 py-1 text-[11px] font-bold text-[#b0102b]">
          Unclaimed
        </span>
      </div>

      <p className="mt-5 text-5xl font-extrabold tracking-[-0.045em]">€3,310</p>
      <p className="mt-1 text-sm text-neutral-500">found across 8 societies</p>

      <BarChart />

      <div className="mt-4 flex items-center justify-between text-xs text-neutral-500">
        <span>Paid out monthly</span>
        <span className="flex items-center gap-1.5 font-bold text-neutral-950">
          <span className="grid size-4 place-items-center rounded-full bg-brand text-white">
            <CheckIcon className="size-2" />
          </span>
          Keep 100%
        </span>
      </div>
    </div>
  )
}

/** Bars grow up from the baseline one after another once the card has landed. */
function BarChart() {
  return (
    <div className="mt-5 border-b border-neutral-200 pb-1">
      <div className="flex h-[96px] items-end gap-2">
        {STATEMENT_BARS.map((bar, index) => (
          <motion.div
            key={bar.code}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: HERO_TIMELINE.statement + 0.5 + index * 0.07 }}
            style={{ height: `${(bar.amount / MAX_AMOUNT) * 100}%` }}
            className="flex-1 origin-bottom rounded-t-md rounded-b-sm bg-gradient-to-b from-[#f12c4a] to-[#a80e28]"
          />
        ))}
      </div>
      <div className="mt-1.5 flex gap-2">
        {STATEMENT_BARS.map((bar) => (
          <span key={bar.code} className="flex-1 text-center text-[10px] font-bold tracking-wide text-neutral-500">
            {bar.code}
          </span>
        ))}
      </div>
    </div>
  )
}
