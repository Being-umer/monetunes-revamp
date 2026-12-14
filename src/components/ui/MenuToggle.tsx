import { motion, type Transition } from 'framer-motion'
import { cn } from '@/lib/cn'

interface MenuToggleProps {
  isOpen: boolean
  onToggle: () => void
  controls: string
  className?: string
}

const BAR_STYLES = 'absolute left-0 h-[2px] w-full rounded-full bg-current'
const BAR_TRANSITION: Transition = { duration: 0.3, ease: 'easeInOut' }

/** Hamburger button that turns into a close (×) icon when the menu is open. */
export function MenuToggle({ isOpen, onToggle, controls, className }: MenuToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={controls}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      className={cn(
        'grid size-10 place-items-center text-white/85 transition-colors hover:text-white',
        className,
      )}
    >
      <span className="relative block h-4 w-5">
        <motion.span
          className={cn(BAR_STYLES, 'top-0')}
          animate={isOpen ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
          transition={BAR_TRANSITION}
        />
        <motion.span
          className={cn(BAR_STYLES, 'top-[7px]')}
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={BAR_TRANSITION}
        />
        <motion.span
          className={cn(BAR_STYLES, 'top-[14px]')}
          animate={isOpen ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
          transition={BAR_TRANSITION}
        />
      </span>
    </button>
  )
}
