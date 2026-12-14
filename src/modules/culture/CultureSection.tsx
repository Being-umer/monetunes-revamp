import { ArrowRightIcon } from '@/components/icons'
import { ButtonLink, Container, SectionHeading, SerifAccent } from '@/components/ui'
import { Vinyl } from '@/components/visuals'
import { LINKS } from '@/config/site'
import { useReveal } from '@/hooks'
import { useCultureScroll } from './useCultureScroll'

const PARAGRAPHS = [
  'Traditional royalty infrastructure is made for CDs and vinyl, not TikTok and streaming. It’s slow, unclear, and outdated.',
  'Monetunes was created for today’s music world, where a track can go viral overnight. By blending sharp music expertise with technology, we track, collect, and help scale catalogs that grow at the speed of culture.',
]

export function CultureSection() {
  const sectionRef = useCultureScroll<HTMLElement>()
  const copyRef = useReveal<HTMLDivElement>()

  return (
    <section
      ref={sectionRef}
      aria-labelledby="culture-heading"
      className="relative overflow-hidden bg-[#0b0708] py-32 md:py-48"
    >
      {/* Giant outlined words drifting behind the copy. */}
      <p
        aria-hidden
        data-culture="ticker"
        className="pointer-events-none absolute left-0 top-1/2 -mt-[9vw] whitespace-nowrap text-[18vw] font-extrabold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.08)]"
      >
        Speed of culture · Speed of culture · Speed of culture
      </p>

      {/* A large record peeking in from the right, turning with the scroll. */}
      <div aria-hidden className="absolute -right-[30vw] top-1/2 hidden aspect-square w-[62vw] max-w-[820px] -translate-y-1/2 md:block lg:-right-[14vw]">
        <div data-culture="record" className="relative size-full">
          <Vinyl className="relative size-full" />
        </div>
      </div>

      <Container className="relative">
        <div ref={copyRef} className="max-w-xl">
          <SectionHeading
            id="culture-heading"
            eyebrow="Top 1% of publishers"
            title={
              <>
                Built for the <SerifAccent>speed</SerifAccent> of culture
              </>
            }
          />
          {PARAGRAPHS.map((text, index) => (
            <p key={index} data-reveal={0.2 + index * 0.1} className="mt-6 text-lg leading-relaxed text-white/65">
              {text}
            </p>
          ))}
          <ButtonLink data-reveal="0.4" href={LINKS.signUp} size="lg" className="mt-9">
            Try now for free
            <ArrowRightIcon className="size-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
