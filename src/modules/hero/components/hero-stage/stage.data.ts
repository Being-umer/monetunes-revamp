import abramusLogo from '@/assets/marquee/abramus.webp'
import acumLogo from '@/assets/marquee/acum.webp'
import akmLogo from '@/assets/marquee/akm.webp'
import ascapLogo from '@/assets/societies/ascap.png'
import gemaLogo from '@/assets/societies/gema.png'
import jasracLogo from '@/assets/societies/jasrac.png'
import prsLogo from '@/assets/societies/prs.png'
import sacemLogo from '@/assets/societies/sacem.png'

export interface RoyaltyMatch {
  society: string
  country: string
  kind: string
  amount: number
  logo: string
  logoScale: number
}

/** Illustrative matches for the live feed. This is a demo, not real data. */
export const SAMPLE_MATCHES: RoyaltyMatch[] = [
  { society: 'GEMA', country: 'Germany', kind: 'Black box', amount: 412, logo: gemaLogo, logoScale: 0.62 },
  { society: 'PRS for Music', country: 'United Kingdom', kind: 'Unmatched works', amount: 1108, logo: prsLogo, logoScale: 0.62 },
  { society: 'SACEM', country: 'France', kind: 'Performance', amount: 286, logo: sacemLogo, logoScale: 0.8 },
  { society: 'ASCAP', country: 'United States', kind: 'Black box', amount: 734, logo: ascapLogo, logoScale: 0.86 },
  { society: 'JASRAC', country: 'Japan', kind: 'Performance', amount: 198, logo: jasracLogo, logoScale: 0.86 },
  { society: 'AKM', country: 'Austria', kind: 'Unmatched works', amount: 157, logo: akmLogo, logoScale: 0.66 },
  { society: 'ACUM', country: 'Israel', kind: 'Black box', amount: 94, logo: acumLogo, logoScale: 0.6 },
  { society: 'ABRAMUS', country: 'Brazil', kind: 'Performance', amount: 321, logo: abramusLogo, logoScale: 0.6 },
]

export const FEED = {
  visibleCount: 3,
  intervalMs: 2600,
}

/** Example statement: unclaimed royalties per country. Sums to the card's €3,310 total. */
export const STATEMENT_BARS = [
  { code: 'FR', amount: 820 },
  { code: 'UK', amount: 640 },
  { code: 'DE', amount: 510 },
  { code: 'JP', amount: 430 },
  { code: 'BR', amount: 300 },
  { code: 'IL', amount: 240 },
  { code: 'AT', amount: 210 },
  { code: 'US', amount: 160 },
]

export const STAGE_ARIA_LABEL =
  'A spinning Monetunes record between an example royalty statement and a live scan of example royalty matches'
