import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDownIcon } from '@/components/icons'
import { cn } from '@/lib/cn'
import type { NavMenuItem } from '@/types/navigation'

interface MobileNavGroupProps {
  menu: NavMenuItem
  onNavigate: () => void
}

/** Collapsible section of the mobile menu (e.g. "Use Cases"). */
export function MobileNavGroup({ menu, onNavigate }: MobileNavGroupProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const listId = useId()

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsExpanded((expanded) => !expanded)}
        aria-expanded={isExpanded}
        aria-controls={listId}
        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-fg-secondary transition-colors hover:bg-fg-primary/[0.04] hover:text-fg-primary"
      >
        {menu.label}
        <ChevronDownIcon
          className={cn('size-4 transition-transform duration-200', isExpanded && 'rotate-180')}
        />
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={listId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="ml-4 flex flex-col border-l border-fg-primary/10 py-1 pl-2">
              {menu.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-fg-secondary transition-colors hover:text-fg-primary"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
