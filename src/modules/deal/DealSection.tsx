import { ArrowRightIcon } from '@/components/icons'
import { ButtonLink, Container, SectionHeading, SerifAccent } from '@/components/ui'
import { LINKS } from '@/config/site'
import { useReveal } from '@/hooks'
import { DEAL_POINTS } from './deal.content'
import { DealTile } from './DealTile'
import { useDealTimeline } from './useDealTimeline'

export function DealSection() {
  const sectionRef = useDealTimeline<HTMLElement>()
  const headingRef = useReveal<HTMLDivElement>()

  return (
    <section
      ref={sectionRef}
      aria-labelledby="deal-heading"
      className="relative bg-[#0b0708] py-28 md:py-40 lg:flex lg:h-[100svh] lg:items-center lg:py-0"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div ref={headingRef}>
          <SectionHeading
            id="deal-heading"
            eyebrow="The deal"
            title={
              <>
                Nothing upfront. We earn when you get <SerifAccent>paid</SerifAccent>.
              </>
            }
            lead="If we don’t collect anything for you, you pay nothing. That’s the whole model."
          />
          <ButtonLink data-reveal="0.3" href={LINKS.signUp} size="lg" className="mt-9">
            Try now for free
            <ArrowRightIcon className="size-4" />
          </ButtonLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {DEAL_POINTS.map((point) => (
            <DealTile key={point.label} point={point} />
          ))}
        </div>
      </Container>
    </section>
  )
}
