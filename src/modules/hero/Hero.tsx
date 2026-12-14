import { Container } from '@/components/ui'
import { DemoPrompt } from './components/DemoPrompt'
import { HeroBackdrop } from './components/HeroBackdrop'
import { HeroBadge } from './components/HeroBadge'
import { HeroHeading } from './components/HeroHeading'
import { HeroSubtitle } from './components/HeroSubtitle'
import { RoyaltySearch } from './components/RoyaltySearch'
import { SocietyMarquee } from './components/SocietyMarquee'
import { TrustPoints } from './components/TrustPoints'
import { VinylStage } from './components/vinyl-stage'

export function Hero() {
  return (
    <section className="relative isolate">
      <HeroBackdrop />

      {/* Fills the first screen; the logo strip sits on the bottom edge. */}
      <Container className="flex min-h-[100dvh] flex-col">
        {/* minmax(0, …) lets columns shrink below their content's natural width on small screens. */}
        <div className="grid flex-1 grid-cols-1 items-center gap-14 pb-16 pt-28 md:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:pt-28 xl:gap-16">
          <div>
            <HeroBadge />
            <HeroHeading />
            <HeroSubtitle />
            <RoyaltySearch />
            <TrustPoints />
            <DemoPrompt />
          </div>

          <VinylStage className="mx-auto w-full max-w-[560px] lg:max-w-none" />
        </div>

        <SocietyMarquee />
      </Container>
    </section>
  )
}
