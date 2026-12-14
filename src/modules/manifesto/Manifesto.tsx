import { Container, Eyebrow, SplitWords } from '@/components/ui'
import { useReveal, useScrubWords } from '@/hooks'

const STATEMENT =
  'Every year, billions in royalties go unclaimed, stuck in a black box because no one knows who to pay. Even registered with a PRO, most artists are missing money without a publishing deal.'

const DETAIL =
  'Monetunes recovers what’s yours across 200+ collection societies: performance, mechanical, and the royalties that labels and distributors typically don’t collect. We never touch the income you already receive.'

/** One big statement whose words light up as you scroll through it. */
export function Manifesto() {
  const sectionRef = useReveal<HTMLElement>()
  const statementRef = useScrubWords<HTMLParagraphElement>()

  return (
    <section ref={sectionRef} aria-label="Why Monetunes" className="relative bg-[#0b0708] py-32 md:py-48">
      <Container className="max-w-5xl">
        <Eyebrow data-reveal>The black box</Eyebrow>
        <p
          ref={statementRef}
          className="mt-8 text-[32px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[44px] lg:text-[56px]"
        >
          <SplitWords text={STATEMENT} />
        </p>
        <p data-reveal className="mt-12 max-w-2xl text-lg leading-relaxed text-white/60">
          {DETAIL}
        </p>
      </Container>
    </section>
  )
}
