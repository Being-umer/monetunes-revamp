import { Container } from '@/components/ui'
import { HeroBackdrop } from './components/HeroBackdrop'
import { HeroBadge } from './components/HeroBadge'
import { HeroHeading } from './components/HeroHeading'
import { HeroSubtitle } from './components/HeroSubtitle'
import { HeroStage } from './components/hero-stage'
import { RoyaltySearch } from './components/RoyaltySearch'
import { SocietyMarquee } from './components/SocietyMarquee'
import { TrustPoints } from './components/TrustPoints'
import { useHeroParallax } from './hooks/useHeroParallax'

export function Hero() {
  const ref = useHeroParallax<HTMLElement>()

  return (
    <section ref={ref} className="relative isolate overflow-hidden">
      <HeroBackdrop />

      <Container className="flex flex-col items-center pt-32 text-center md:pt-40">
        <div data-parallax="copy" className="flex w-full flex-col items-center">
          <HeroBadge />
          <HeroHeading />
          <HeroSubtitle />
          <RoyaltySearch />
          <TrustPoints />
        </div>

        <HeroStage className="mt-14 w-full md:mt-16" />
      </Container>

      <Container className="relative z-10">
        <SocietyMarquee />
      </Container>
    </section>
  )
}
