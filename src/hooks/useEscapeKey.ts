import { useEffect } from 'react'

/** Calls `onEscape` when the Escape key is pressed. */
export function useEscapeKey(onEscape: () => void, isEnabled = true): void {
  useEffect(() => {
    if (!isEnabled) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onEscape, isEnabled])
}
