/*
 * Small visuals that sit inside the deal tiles. Elements marked data-deal-fill,
 * data-deal-month or data-deal-row are animated by useDealTimeline when their tile appears.
 */

/** 15% to Monetunes, the rest to the artist, as one bar. */
export function CommissionSplit() {
  return (
    <div>
      <div className="flex h-2.5 gap-1 overflow-hidden rounded-full">
        <span data-deal-fill className="w-[15%] origin-left rounded-full bg-white/30" />
        <span data-deal-fill className="flex-1 origin-left rounded-full bg-gradient-to-r from-brand to-[hsl(351_88%_60%)]" />
      </div>
      <div className="mt-2 flex justify-between text-[11px] font-semibold uppercase tracking-wider">
        <span className="text-white/50">Monetunes 15%</span>
        <span className="text-[hsl(351_100%_72%)]">You 85%</span>
      </div>
    </div>
  )
}

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']

/** Twelve months, each one a payout. */
export function PayoutMonths() {
  return (
    <div className="flex items-end gap-[3px]">
      {MONTHS.map((month, index) => (
        <span key={index} className="flex flex-1 flex-col items-center gap-1">
          <span data-deal-month className="h-5 w-full origin-bottom rounded-sm bg-brand/80" />
          <span className="text-[9px] font-semibold text-white/40">{month}</span>
        </span>
      ))}
    </div>
  )
}

/** The first year filled in, then an open-ended "cancel anytime" track. */
export function TermTrack() {
  return (
    <div>
      <div className="flex h-2.5 items-center gap-1.5">
        <span className="h-full w-1/3 overflow-hidden rounded-full bg-white/10">
          <span data-deal-fill className="block h-full origin-left rounded-full bg-gradient-to-r from-brand to-[hsl(351_88%_60%)]" />
        </span>
        <span className="h-px flex-1 border-t border-dashed border-white/25" />
      </div>
      <div className="mt-2 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-white/50">
        <span className="text-[hsl(351_100%_72%)]">Year 1</span>
        <span>Cancel anytime</span>
      </div>
    </div>
  )
}

/** A fully filled bar: every right stays with the artist. */
export function OwnershipBar() {
  return (
    <div>
      <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
        <span data-deal-fill className="block h-full origin-left rounded-full bg-gradient-to-r from-brand to-[hsl(351_88%_60%)]" />
      </div>
      <div className="mt-2 flex justify-between text-[11px] font-semibold uppercase tracking-wider">
        <span className="text-white/50">Ownership</span>
        <span className="text-[hsl(351_100%_72%)]">You</span>
      </div>
    </div>
  )
}

const INCOME_ROWS = [
  { source: 'Distributor', effect: 'Keeps paying', isNew: false },
  { source: 'Monetunes', effect: '+ Publishing', isNew: true },
]

/** Existing income stays as it is; Monetunes adds publishing on top. */
export function IncomeStack() {
  return (
    <ul className="space-y-1.5">
      {INCOME_ROWS.map((row) => (
        <li
          key={row.source}
          data-deal-row
          className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold"
        >
          <span className="text-white/70">{row.source}</span>
          <span className={row.isNew ? 'text-[hsl(351_100%_72%)]' : 'text-white/45'}>{row.effect}</span>
        </li>
      ))}
    </ul>
  )
}
