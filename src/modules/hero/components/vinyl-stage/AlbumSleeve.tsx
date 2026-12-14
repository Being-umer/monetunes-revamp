import markUrl from '@/assets/brand/monetunes-mark.png'
import { cn } from '@/lib/cn'

// Rings printed on the cover, echoing the record inside.
const PRINTED_RINGS = Array.from({ length: 11 }, (_, index) => 60 + index * 26)

/**
 * The record's cardboard sleeve. The artwork is one SVG, so it scales
 * cleanly at any size; paper grain and a light sheen sit on top.
 */
export function AlbumSleeve({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[6px] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.9),inset_0_0_0_1px_rgb(255_255_255/0.12)]',
        className,
      )}
    >
      <svg viewBox="0 0 400 400" className="block size-full" aria-hidden>
        <defs>
          <linearGradient id="sleeve-art" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e5223f" />
            <stop offset="0.55" stopColor="#b3122d" />
            <stop offset="1" stopColor="#5e0817" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#sleeve-art)" />

        <g fill="none" stroke="rgb(0 0 0 / 0.16)">
          {PRINTED_RINGS.map((radius) => (
            <circle key={radius} cx="335" cy="335" r={radius} />
          ))}
        </g>

        {/* Monetunes mark (red on transparent, filtered to white) and wordmark. */}
        <image href={markUrl} x="28" y="28" width="30" height="30" style={{ filter: 'brightness(0) invert(1)' }} />
        <text x="68" y="49" fill="#fff" fontSize="13" fontWeight="700" letterSpacing="4">
          MONETUNES
        </text>

        <text x="22" y="296" fill="#0b0708" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="150">
          owed.
        </text>

        <text x="28" y="360" fill="rgb(255 255 255 / 0.8)" fontSize="11" fontWeight="600" letterSpacing="3">
          ROYALTIES FOUND · VOL. 01
        </text>

        {/* Gold "Keep 100%" sticker, slapped on at an angle. */}
        <g transform="translate(330 82) rotate(-14)">
          <circle r="44" fill="#F2B544" />
          <circle r="37" fill="none" stroke="rgb(11 7 8 / 0.3)" strokeDasharray="2 3" />
          <text y="-5" textAnchor="middle" fill="#0b0708" fontSize="12" fontWeight="800" letterSpacing="2">
            KEEP
          </text>
          <text y="16" textAnchor="middle" fill="#0b0708" fontSize="21" fontWeight="900">
            100%
          </text>
        </g>
      </svg>

      {/* Paper grain and a soft light sheen make the cardboard feel real. */}
      <div className="bg-noise absolute inset-0 opacity-[0.18] mix-blend-overlay" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.18),transparent_40%)]" />
    </div>
  )
}
