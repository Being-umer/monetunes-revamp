import type { Step } from './steps.content'

/** One numbered step. The icon circle sits on the progress line and turns red when the line reaches it. */
export function StepCard({ step }: { step: Step }) {
  const { Icon } = step

  return (
    <li data-step className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm">
      <span
        data-step-dot
        className="relative z-10 grid size-14 place-items-center rounded-full border border-white/15 bg-[#140d10] text-white"
      >
        <Icon className="size-6" />
      </span>
      <p className="mt-8 text-sm font-semibold tracking-[0.2em] text-white/40">{step.number}</p>
      <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white">{step.title}</h3>
      <p className="mt-3 leading-relaxed text-white/60">{step.description}</p>
    </li>
  )
}
