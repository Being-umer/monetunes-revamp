import { PlusIcon } from '@/components/icons'
import type { Faq } from './faq.content'

/** A native <details> accordion row: keyboard and screen-reader friendly with no extra code. */
export function FaqItem({ faq, delay }: { faq: Faq; delay: number }) {
  return (
    <details
      data-reveal={delay}
      className="group rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-300 open:bg-white/[0.06]"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left text-base font-semibold text-white md:text-lg [&::-webkit-details-marker]:hidden">
        {faq.question}
        <PlusIcon className="size-5 shrink-0 text-white/60 transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <p className="px-6 pb-6 leading-relaxed text-white/60">{faq.answer}</p>
    </details>
  )
}
