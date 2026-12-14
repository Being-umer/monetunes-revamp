import type { DealPoint } from './deal.content'

/** One term of the deal: a big value, its label and a short note. */
export function DealTile({ point, delay }: { point: DealPoint; delay: number }) {
  return (
    <div
      data-reveal={delay}
      className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-brand/40 hover:bg-brand/[0.06]"
    >
      <p className="text-4xl font-extrabold tracking-[-0.04em] text-white">{point.value}</p>
      <p className="mt-1 text-sm font-semibold text-white/80">{point.label}</p>
      <p className="mt-4 text-sm leading-relaxed text-white/55">{point.note}</p>
    </div>
  )
}
