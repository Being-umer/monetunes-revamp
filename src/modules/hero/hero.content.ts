export interface HeadlineWord {
  text: string
  /** Gradient text plus a hand-drawn underline. */
  isHighlighted?: boolean
  /** Punctuation kept on the same line as the word. */
  trailing?: string
}

export const HEADLINE: HeadlineWord[] = [
  { text: 'Find' },
  { text: 'royalties' },
  { text: 'you’re' },
  { text: 'owed', isHighlighted: true, trailing: '.' },
]

export const BADGE = {
  tag: 'Free',
  text: 'Royalty calculator: see what you’re missing',
}

export const SUBTITLE =
  'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.'

export const TRUST_POINTS = ['No subscription', 'No upfront fee', 'Keep 100% ownership']

export const MARQUEE_LABEL = 'Reconciling across 200+ societies'

export interface MarqueeLogo {
  name: string
  src: string
}

// Every file in assets/marquee becomes a logo, named after its file (acam.webp -> "ACAM").
const logoFiles = import.meta.glob<string>('/src/assets/marquee/*.webp', {
  eager: true,
  import: 'default',
})

export const MARQUEE_LOGOS: MarqueeLogo[] = Object.entries(logoFiles).map(([path, src]) => ({
  name: path.split('/').pop()!.replace('.webp', '').toUpperCase(),
  src,
}))
