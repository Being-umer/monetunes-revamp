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

export const STAGE_ARIA_LABEL =
  'A Monetunes vinyl record sliding out of its sleeve, next to a live feed of example royalty matches'
