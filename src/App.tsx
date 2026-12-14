import { MotionConfig } from 'framer-motion'
import { Header } from '@/components/layout/header'
import { Hero } from '@/modules/hero'

export default function App() {
  return (
    // reducedMotion="user": visitors who ask their OS for less motion get fades only, no movement.
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="overflow-hidden">
        <Hero />
      </main>
    </MotionConfig>
  )
}
