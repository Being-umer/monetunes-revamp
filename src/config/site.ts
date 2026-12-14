import type { NavItem, NavLinkItem } from '@/types/navigation'

const SITE_URL = 'https://www.monetunes.com'
const APP_URL = 'https://app.monetunes.com'

export const LINKS = {
  home: SITE_URL,
  signIn: `${APP_URL}/login`,
  signUp: `${APP_URL}/signup`,
  bookDemo: 'https://cal.com/team/monetunes',
  royaltyCalculator: `${SITE_URL}/free-royalty-calculator`,
} as const

export const USE_CASES: NavLinkItem[] = [
  { label: 'For Record Labels', href: `${SITE_URL}/for/record-labels` },
  { label: 'For Management Agencies', href: `${SITE_URL}/for/management-agencies` },
  { label: 'For Booking Agencies', href: `${SITE_URL}/for/booking-agencies` },
  { label: 'For Songwriters', href: `${SITE_URL}/for/songwriters` },
  { label: 'For Producers', href: `${SITE_URL}/for/producers` },
]

export const NAV_ITEMS: NavItem[] = [
  { label: 'Pricing', href: `${SITE_URL}/pricing` },
  { label: 'Partners', href: `${SITE_URL}/partners` },
  { label: 'How it works', href: `${SITE_URL}/how-it-works` },
  { label: 'Use Cases', items: USE_CASES },
  { label: 'Blog', href: `${SITE_URL}/blog` },
]

export const CALCULATOR_LINK: NavLinkItem = {
  label: 'Free Royalty Calculator',
  href: LINKS.royaltyCalculator,
}
