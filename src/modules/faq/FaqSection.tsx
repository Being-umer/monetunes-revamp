import { Container, SectionHeading, SerifAccent } from '@/components/ui'
import { useReveal } from '@/hooks'
import { FAQS } from './faq.content'
import { FaqItem } from './FaqItem'

export function FaqSection() {
  const ref = useReveal<HTMLElement>()

  return (
    <section ref={ref} id="faq" aria-labelledby="faq-heading" className="bg-[#0b0708] py-28 md:py-40">
      <Container className="max-w-3xl">
        <SectionHeading
          id="faq-heading"
          align="center"
          eyebrow="Questions"
          title={
            <>
              The questions artists ask <SerifAccent>first</SerifAccent>.
            </>
          }
        />
        <div className="mt-14 space-y-3">
          {FAQS.map((faq, index) => (
            <FaqItem key={faq.question} faq={faq} delay={index * 0.06} />
          ))}
        </div>
      </Container>
    </section>
  )
}
