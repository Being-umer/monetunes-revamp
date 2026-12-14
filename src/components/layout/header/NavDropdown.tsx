import { useCallback, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRightIcon, ChevronDownIcon } from '@/components/icons'
import { useClickOutside, useEscapeKey } from '@/hooks'
import { cn } from '@/lib/cn'
import type { NavMenuItem } from '@/types/navigation'
import { NAV_ENTRY_STYLES } from './navStyles'

export function NavDropdown({ menu }: { menu: NavMenuItem }) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  const close = useCallback(() => setIsOpen(false), [])
  useClickOutside(containerRef, close, isOpen)
  useEscapeKey(close, isOpen)

  return (
    <div ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={NAV_ENTRY_STYLES}
      >
        {menu.label}
        <ChevronDownIcon
          className={cn('size-3.5 transition-transform duration-200', isOpen && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute left-0 top-full mt-3 grid w-[440px] origin-top-left grid-cols-2 gap-1 rounded-2xl border border-fg-primary/10 bg-surface-2/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl"
          >
            {menu.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-fg-secondary transition-colors hover:bg-fg-primary/[0.06] hover:text-fg-primary"
              >
                {item.label}
                <ArrowRightIcon className="size-3.5 -translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
