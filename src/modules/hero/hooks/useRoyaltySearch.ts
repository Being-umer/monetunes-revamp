import { useEffect, useRef, useState } from 'react'

export type SearchStatus = 'idle' | 'searching' | 'done'

const MIN_QUERY_LENGTH = 2

// This demo has no royalty API behind it, so the search is simulated.
const SIMULATED_SEARCH_MS = 1200

/** State for the hero's "Artist name or Spotify link" search. */
export function useRoyaltySearch() {
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [status, setStatus] = useState<SearchStatus>('idle')
  const timeoutRef = useRef<number>()

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const updateQuery = (value: string) => {
    setQuery(value)
    if (status === 'done') setStatus('idle')
  }

  /** Starts a search. Returns false if the query is too short to run. */
  const submit = (): boolean => {
    const trimmed = query.trim()
    if (trimmed.length < MIN_QUERY_LENGTH) return false

    setSubmittedQuery(trimmed)
    setStatus('searching')
    timeoutRef.current = window.setTimeout(() => setStatus('done'), SIMULATED_SEARCH_MS)
    return true
  }

  return {
    query,
    updateQuery,
    submittedQuery,
    status,
    isSearching: status === 'searching',
    submit,
  }
}
