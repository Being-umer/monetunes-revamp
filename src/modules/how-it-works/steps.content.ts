import { ChartIcon, MusicIcon, UserPlusIcon } from '@/components/icons'

export const STEPS = [
  { number: '01', title: 'Sign Up', description: 'Create your account in under a minute.', Icon: UserPlusIcon },
  { number: '02', title: 'Add Your Songs', description: 'Import your tracks or add your works manually.', Icon: MusicIcon },
  { number: '03', title: 'Track Earnings', description: 'Receive royalty statements as they come in.', Icon: ChartIcon },
]

export type Step = (typeof STEPS)[number]
