import { MotionConfig } from 'framer-motion'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { ClosingCta } from '@/modules/closing-cta'
import { CultureSection } from '@/modules/culture'
import { DealSection } from '@/modules/deal'
import { FaqSection } from '@/modules/faq'
import { Hero } from '@/modules/hero'
import { HowItWorks } from '@/modules/how-it-works'
import { Manifesto } from '@/modules/manifesto'
import { StorySection } from '@/modules/story'

/**
 * The homepage reads top to bottom as one story:
 * the promise, the problem, how it's solved, the deal, the questions, the ask.
 */
export default function App() {
  return (
    // reducedMotion="user": visitors who ask their OS for less motion get fades only, no movement.
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Header />
        <main className="overflow-x-clip">
          <Hero />
          <Manifesto />
          <StorySection />
          <HowItWorks />
          <DealSection />
          <CultureSection />
          <FaqSection />
          <ClosingCta />
        </main>
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  )
}
