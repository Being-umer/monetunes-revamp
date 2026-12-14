import { Fragment } from 'react'

/**
 * Splits text into one <span data-word> per word, so scroll animations can
 * light words up one at a time (see useScrubWords).
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(' ')

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span data-word className="inline-block">
            {word}
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  )
}
