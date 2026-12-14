import { ArrowRightIcon, ShieldCheckIcon } from '@/components/icons'
import { ButtonLink, Container, SectionHeading, SerifAccent } from '@/components/ui'
import { LINKS } from '@/config/site'
import { useReveal } from '@/hooks'
import { DEAL } from './deal.content'
import { DealTile } from './DealTile'
import { useDealTimeline } from './useDealTimeline'
import { CommissionSplit, IncomeStack, OwnershipBar, PayoutMonths, TermTrack } from './visuals'

export function DealSection() {
  const sectionRef = useDealTimeline<HTMLElement>()
  const headingRef = useReveal<HTMLDivElement>()

  return (
    <section
      ref={sectionRef}
      aria-labelledby="deal-heading"
      className="relative overflow-hidden bg-[#0b0708] py-28 md:py-40 lg:flex lg:h-[100svh] lg:items-center lg:pb-0 lg:pt-16"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_75%_55%,rgb(150_14_38/0.28),transparent_70%)]" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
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

        {/* Bento grid: two wide tiles, three small ones, one full-width strip. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
          <DealTile point={DEAL.upfront} isHighlighted className="sm:col-span-3" />
          <DealTile point={DEAL.commission} isLarge className="sm:col-span-3">
            <CommissionSplit />
          </DealTile>
          <DealTile point={DEAL.ownership} icon={<ShieldCheckIcon className="size-5" />} className="sm:col-span-2">
            <OwnershipBar />
          </DealTile>
          <DealTile point={DEAL.income} className="sm:col-span-2">
            <IncomeStack />
          </DealTile>
          <DealTile point={DEAL.payouts} className="sm:col-span-2">
            <PayoutMonths />
          </DealTile>
          <DealTile point={DEAL.term} isRow className="sm:col-span-6">
            <TermTrack />
          </DealTile>
        </div>
      </Container>
    </section>
  )
}
