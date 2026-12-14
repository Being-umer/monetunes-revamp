export const DEAL_POINTS = [
  { value: '€0', label: 'upfront', note: 'No subscription and no setup fee. Signing up is free.' },
  { value: '15%', label: 'of what we collect', note: 'Only on royalties we collect for you. 25% on sync placements.' },
  { value: '100%', label: 'yours', note: 'You keep full ownership and control of your songs.' },
  { value: 'Untouched', label: 'your existing income', note: 'We never touch the income you already receive. Your distributor keeps paying you as usual.' },
  { value: 'Monthly', label: 'payouts', note: 'Paid once your balance reaches €50, in the currency you choose.' },
  { value: '1 year', label: 'minimum term', note: 'Then cancel anytime, with full data portability.' },
]

export type DealPoint = (typeof DEAL_POINTS)[number]
