import { Container, SectionHeading, SerifAccent } from '@/components/ui'
import { useReveal } from '@/hooks'
import { StepCard } from './StepCard'
import { STEPS } from './steps.content'
import { useStepsTimeline } from './useStepsTimeline'

export function HowItWorks() {
  const sectionRef = useStepsTimeline<HTMLElement>()
  const headingRef = useReveal<HTMLDivElement>()

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-heading"
      className="relative bg-[#0b0708] py-28 lg:flex lg:h-[100svh] lg:items-center lg:py-0"
    >
      <Container>
        <div ref={headingRef}>
          <SectionHeading
            id="how-heading"
            eyebrow="How it works"
            title={
              <>
                Three steps. No <SerifAccent>guesswork</SerifAccent>.
              </>
            }
            lead="From sign-up to your first deposit."
          />
        </div>

        <div className="relative mt-16">
          {/* Progress line behind the step icons (desktop only). */}
          <div aria-hidden className="absolute inset-x-0 top-14 hidden h-px bg-white/10 lg:block">
            <div data-steps="line" className="h-full origin-left bg-gradient-to-r from-brand to-[hsl(351_88%_60%)]" />
          </div>

          <ol className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
