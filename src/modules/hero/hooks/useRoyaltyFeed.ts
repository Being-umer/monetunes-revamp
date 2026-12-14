import { useEffect, useState } from 'react'

interface FeedOptions {
  /** How many entries are on screen at once. */
  visibleCount: number
  /** Time between new entries. */
  intervalMs: number
  /** Wait before the first entry, to let the entrance animation finish. */
  startDelayMs: number
}

interface FeedEntry<T> {
  /** Unique and ever-increasing, so React and AnimatePresence see each arrival as new. */
  key: number
  item: T
}

/**
 * Plays `items` as an endless "live" feed: one new entry every `intervalMs`,
 * newest first, looping back to the start when the list runs out.
 */
export function useRoyaltyFeed<T extends { amount: number }>(
  items: T[],
  { visibleCount, intervalMs, startDelayMs }: FeedOptions,
) {
  const [arrivedCount, setArrivedCount] = useState(0)

  useEffect(() => {
    let intervalId: number | undefined

    const startId = window.setTimeout(() => {
      setArrivedCount(1)
      intervalId = window.setInterval(() => {
        // Pause while the tab is hidden, so toasts don't pile up off-screen.
        if (!document.hidden) setArrivedCount((count) => count + 1)
      }, intervalMs)
    }, startDelayMs)

    return () => {
      window.clearTimeout(startId)
      window.clearInterval(intervalId)
    }
  }, [intervalMs, startDelayMs])

  const itemAt = (index: number) => items[index % items.length]

  const visible: FeedEntry<T>[] = []
  for (let index = arrivedCount - 1; index >= Math.max(0, arrivedCount - visibleCount); index--) {
    visible.push({ key: index, item: itemAt(index) })
  }

  let total = 0
  for (let index = 0; index < arrivedCount; index++) total += itemAt(index).amount

  return { visible, total }
}
