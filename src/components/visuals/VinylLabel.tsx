import { useId } from 'react'
import markUrl from '@/assets/brand/monetunes-mark.png'
import { cn } from '@/lib/cn'

const RIM_TEXT = 'MONETUNES  •  ROYALTIES FOUND  •  200+ SOCIETIES  •  '

// Text runs around a circle of radius 78 in a 200 × 200 box (circumference ≈ 490).
const RIM_RADIUS = 78
const RIM_CIRCUMFERENCE = 2 * Math.PI * RIM_RADIUS

/**
 * The red paper label in the middle of the record: rim text, the Monetunes
 * mark, the spindle hole and a "Side A" note. It spins with the record.
 */
export function VinylLabel({ className }: { className?: string }) {
  // useId gives ":r1:"; colons are awkward in SVG url references, so drop them.
  const rimPathId = `label-rim-${useId().replace(/:/g, '')}`

  return (
    <div
      className={cn(
        'vinyl-label rounded-full shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18),0_0_0_4px_rgb(0_0_0/0.55)]',
        className,
      )}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <path
            id={rimPathId}
            d={`M100,100 m-${RIM_RADIUS},0 a${RIM_RADIUS},${RIM_RADIUS} 0 1,1 ${RIM_RADIUS * 2},0 a${RIM_RADIUS},${RIM_RADIUS} 0 1,1 -${RIM_RADIUS * 2},0`}
          />
        </defs>

        <text fill="rgb(255 255 255 / 0.82)" fontSize="11" fontWeight="600">
          <textPath href={`#${rimPathId}`} textLength={RIM_CIRCUMFERENCE - 4} lengthAdjust="spacing">
            {RIM_TEXT}
          </textPath>
        </text>

        <circle cx="100" cy="100" r="62" fill="none" stroke="rgb(255 255 255 / 0.2)" strokeWidth="1" />

        {/* The mark is red on transparent; the filter turns it white. */}
        <image
          href={markUrl}
          x="80"
          y="50"
          width="40"
          height="40"
          style={{ filter: 'brightness(0) invert(1)' }}
        />

        {/* Spindle hole */}
        <circle cx="100" cy="100" r="6.5" fill="#0a0a0a" stroke="rgb(255 255 255 / 0.3)" strokeWidth="1" />

        <text
          x="100"
          y="132"
          textAnchor="middle"
          fill="rgb(255 255 255 / 0.65)"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.5"
        >
          SIDE A
        </text>
      </svg>
    </div>
  )
}
