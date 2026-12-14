import { useRef, type FormEvent } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { SearchIcon, SpinnerIcon } from '@/components/icons'
import { Button } from '@/components/ui'
import { fadeUp } from '@/lib/motion'
import { HERO_TIMELINE } from '../hero.timeline'
import { useRoyaltySearch } from '../hooks/useRoyaltySearch'
import { SearchNotice } from './SearchNotice'

// A bright white pill on the dark page: field and button share one frame.
const FORM_STYLES =
  'flex flex-col gap-1.5 rounded-[28px] bg-white p-1.5 shadow-[0_30px_80px_-24px_rgb(0_0_0/0.9)] ' +
  'ring-0 ring-brand/40 transition-shadow duration-300 focus-within:ring-[6px] sm:flex-row sm:rounded-full'

export function RoyaltySearch() {
  const { query, updateQuery, submittedQuery, status, isSearching, submit } = useRoyaltySearch()
  const inputRef = useRef<HTMLInputElement>(null)
  const shakeControls = useAnimationControls()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submit()) return

    // Query too short: shake the bar and put the cursor back in the field.
    inputRef.current?.focus()
    shakeControls.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.4 } })
  }

  return (
    <motion.div {...fadeUp(HERO_TIMELINE.search)} className="mx-auto mt-10 w-full max-w-xl text-left">
      <motion.form role="search" onSubmit={handleSubmit} animate={shakeControls} className={FORM_STYLES}>
        <label className="relative flex flex-1 items-center">
          <SearchIcon className="pointer-events-none absolute left-5 size-[18px] text-neutral-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Artist name or Spotify link"
            aria-label="Artist name or Spotify link"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className="h-12 w-full rounded-full bg-transparent pl-12 pr-3 text-base text-neutral-950 placeholder:text-neutral-500 focus:outline-none"
          />
        </label>

        <Button type="submit" size="lg" disabled={isSearching} className="sm:min-w-[11.5rem]">
          {isSearching ? (
            <>
              <SpinnerIcon className="size-4 animate-spin" />
              Searching
            </>
          ) : (
            'Find my royalties'
          )}
        </Button>
      </motion.form>

      <p className="sr-only" aria-live="polite">
        {isSearching ? 'Searching' : ''}
      </p>
      <SearchNotice isVisible={status === 'done'} query={submittedQuery} />
    </motion.div>
  )
}
