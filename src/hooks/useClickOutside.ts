import { useEffect, type RefObject } from 'react'

/** Calls `onOutsideClick` when the user presses anywhere outside `ref`. */
export function useClickOutside(
  ref: RefObject<HTMLElement>,
  onOutsideClick: () => void,
  isEnabled = true,
): void {
  useEffect(() => {
    if (!isEnabled) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) onOutsideClick()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [ref, onOutsideClick, isEnabled])
}
