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

export const FOOTER_TAGLINE = 'The modern alternative to publishing deals.'

export const FOOTER_COLUMNS: { title: string; links: NavLinkItem[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Pricing', href: `${SITE_URL}/pricing` },
      { label: 'How it works', href: `${SITE_URL}/how-it-works` },
      CALCULATOR_LINK,
      { label: 'Blog', href: `${SITE_URL}/blog` },
    ],
  },
  { title: 'Use cases', links: USE_CASES },
  {
    title: 'Company',
    links: [
      { label: 'Partners', href: `${SITE_URL}/partners` },
      { label: 'Book a demo', href: LINKS.bookDemo },
      { label: 'Sign in', href: LINKS.signIn },
      { label: 'Sign up', href: LINKS.signUp },
    ],
  },
]
