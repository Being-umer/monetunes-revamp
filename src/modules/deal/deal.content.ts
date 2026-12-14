export interface DealPoint {
  value: string
  label: string
  note: string
  /** When set, the number counts up from 0 as the tile appears. */
  count?: { to: number; suffix: string }
}

export const DEAL = {
  upfront: { value: '€0', label: 'upfront', note: 'No subscription and no setup fee. Signing up is free.' },
  commission: {
    value: '15%',
    label: 'of what we collect',
    note: 'Only on royalties we collect for you. 25% on sync placements.',
    count: { to: 15, suffix: '%' },
  },
  ownership: {
    value: '100%',
    label: 'yours',
    note: 'You keep full ownership and control of your songs.',
    count: { to: 100, suffix: '%' },
  },
  income: {
    value: 'Untouched',
    label: 'your existing income',
    note: 'We never touch the income you already receive. Your distributor keeps paying you as usual.',
  },
  payouts: { value: 'Monthly', label: 'payouts', note: 'Paid once your balance reaches €50, in the currency you choose.' },
  term: { value: '1 year', label: 'minimum term', note: 'Then cancel anytime, with full data portability.' },
} satisfies Record<string, DealPoint>
