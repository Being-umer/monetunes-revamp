import { ArrowRightIcon, CheckIcon } from '@/components/icons'
import { ButtonLink, Container, SerifAccent } from '@/components/ui'
import { Vinyl } from '@/components/visuals'
import { LINKS } from '@/config/site'
import { useReveal } from '@/hooks'
import { TRUST_POINTS } from '@/modules/hero/hero.content'
import { useRecordRise } from './useRecordRise'

/** The last word before the footer, with a giant record rising from the bottom edge. */
export function ClosingCta() {
  const sectionRef = useRecordRise<HTMLElement>()
  const copyRef = useReveal<HTMLDivElement>()

  return (
    <section ref={sectionRef} aria-labelledby="cta-heading" className="relative overflow-hidden bg-[#0b0708] pt-28 md:pt-40">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,rgb(150_14_38/0.5),transparent_70%)]" />

      <Container className="relative z-10 text-center">
        <div ref={copyRef}>
          <h2
            id="cta-heading"
            data-reveal
            className="mx-auto max-w-4xl text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl"
          >
            You made the music. We’ll make sure you get <SerifAccent>paid</SerifAccent> for it.
          </h2>
          <p data-reveal="0.1" className="mx-auto mt-7 max-w-[44ch] text-lg leading-relaxed text-white/65">
            Join thousands of talented artists already collecting their royalties worldwide.
          </p>

          <div data-reveal="0.2" className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={LINKS.signUp} size="lg">
              Try now for free
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href={LINKS.bookDemo} target="_blank" rel="noreferrer" variant="ghost" size="lg" className="border border-white/15">
              Book a demo
            </ButtonLink>
          </div>

          <ul data-reveal="0.3" className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-medium text-white/70">
                <CheckIcon className="size-3.5 text-[hsl(351_100%_70%)]" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Only the top half of the record shows; the rest stays below the section edge. */}
      <div aria-hidden className="relative mx-auto mt-20 aspect-[2/1] w-[92%] max-w-[880px] overflow-hidden">
        <div data-cta="record" className="absolute inset-x-0 top-0 aspect-square">
          <Vinyl className="relative size-full" />
        </div>
      </div>
    </section>
  )
}
