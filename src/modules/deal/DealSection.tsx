import { ArrowRightIcon } from '@/components/icons'
import { ButtonLink, Container, SectionHeading, SerifAccent } from '@/components/ui'
import { LINKS } from '@/config/site'
import { useReveal } from '@/hooks'
import { DEAL_POINTS } from './deal.content'
import { DealTile } from './DealTile'

export function DealSection() {
  const ref = useReveal<HTMLElement>()

  return (
    <section ref={ref} aria-labelledby="deal-heading" className="relative bg-[#0b0708] py-28 md:py-40">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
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
          {DEAL_POINTS.map((point, index) => (
            <DealTile key={point.label} point={point} delay={(index % 2) * 0.12} />
          ))}
        </div>
      </Container>
    </section>
  )
}
