import markUrl from '@/assets/brand/monetunes-mark.png'
import { ArrowRightIcon } from '@/components/icons'
import { ButtonLink, Container, SplitWords } from '@/components/ui'
import { LINKS } from '@/config/site'
import { HOME, SCATTERED, SOCIETY_CHIPS } from './story.content'
import { useStoryTimeline } from './useStoryTimeline'

/**
 * Pinned section: societies scattered around the screen gather into one
 * Monetunes mark as you scroll. With reduced motion, everything simply stacks.
 */
export function StorySection() {
  const ref = useStoryTimeline<HTMLElement>()

  return (
    <section
      ref={ref}
      aria-labelledby="story-heading"
      className="relative overflow-hidden bg-[#0b0708] py-28 motion-safe:h-[100svh] motion-safe:py-0"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_50%_30%,rgb(150_14_38/0.35),transparent_70%)]" />

      {/* Floating society chips (decorative). */}
      <div aria-hidden className="absolute inset-0 hidden motion-safe:block">
        {SOCIETY_CHIPS.map((chip) => (
          <span
            key={chip.name}
            data-story="chip"
            style={{ left: `${chip.x}%`, top: `${chip.y}%` }}
            className="absolute flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/75 backdrop-blur-md md:text-sm"
          >
            {chip.name}
            <span className="text-[10px] font-medium tracking-wider text-white/45">{chip.currency}</span>
          </span>
        ))}

        <div data-story="mark" className="absolute left-[calc(50%-3rem)] top-[22%] size-24">
          <div data-story="mark-inner" className="grid size-full place-items-center rounded-full border border-white/10 bg-white/[0.04] shadow-[0_0_80px_hsl(var(--accent-brand)/0.55)] backdrop-blur-md">
            <img src={markUrl} alt="" className="size-12" />
          </div>
        </div>
      </div>

      <Container className="relative z-10 grid h-full place-items-center text-center">
        <div className="grid w-full max-w-4xl gap-24 pt-[14vh] motion-safe:gap-0 [&>*]:motion-safe:[grid-area:1/1]">
          <div data-story="scattered-block">
            <h2
              id="story-heading"
              data-story="scattered"
              className="text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl"
            >
              <SplitWords text={SCATTERED.title} />
            </h2>
            <p data-story="scattered-body" className="mx-auto mt-7 max-w-[46ch] text-lg leading-relaxed text-white/65">
              {SCATTERED.body}
            </p>
          </div>

          <div data-story="home">
            <h2 className="text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              <SplitWords text={HOME.title} />
            </h2>
            <p className="mx-auto mt-7 max-w-[46ch] text-lg leading-relaxed text-white/65">{HOME.body}</p>
            <ButtonLink href={LINKS.signUp} size="lg" className="mt-9">
              {HOME.cta}
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
