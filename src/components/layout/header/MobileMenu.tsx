import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { ButtonLink } from '@/components/ui'
import { CALCULATOR_LINK, LINKS, NAV_ITEMS } from '@/config/site'
import { cn } from '@/lib/cn'
import { EASE_OUT_EXPO } from '@/lib/motion'
import { isNavMenu } from '@/types/navigation'
import { MobileNavGroup } from './MobileNavGroup'
import { CALCULATOR_PILL_STYLES } from './navStyles'

interface MobileMenuProps {
  id: string
  isOpen: boolean
  onClose: () => void
}

const listVariants: Variants = {
  open: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
}

const itemVariants: Variants = {
  closed: { opacity: 0, y: -6 },
  open: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
}

const LINK_STYLES =
  'block rounded-xl px-4 py-3 text-sm font-medium text-fg-secondary transition-colors hover:bg-fg-primary/[0.05] hover:text-fg-primary'

/** Glass dropdown card under the header pill, with a dimmed backdrop. */
export function MobileMenu({ id, isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            aria-hidden
          />

          <motion.div
            id={id}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="fixed inset-x-3 top-[76px] z-40 max-h-[calc(100dvh-92px)] origin-top overflow-y-auto rounded-3xl border border-fg-primary/10 bg-surface-1/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              aria-label="Mobile"
              variants={listVariants}
              initial="closed"
              animate="open"
              className="flex flex-col gap-0.5"
            >
              {NAV_ITEMS.map((item) => (
                <motion.div key={item.label} variants={itemVariants}>
                  {isNavMenu(item) ? (
                    <MobileNavGroup menu={item} onNavigate={onClose} />
                  ) : (
                    <a href={item.href} onClick={onClose} className={LINK_STYLES}>
                      {item.label}
                    </a>
                  )}
                </motion.div>
              ))}

              <motion.a
                variants={itemVariants}
                href={CALCULATOR_LINK.href}
                onClick={onClose}
                className={cn('mx-2 mt-2 px-4 py-3 text-center text-sm', CALCULATOR_PILL_STYLES)}
              >
                {CALCULATOR_LINK.label}
              </motion.a>
            </motion.nav>

            <div className="mt-3 flex flex-col gap-2 border-t border-fg-primary/10 p-2 pt-4">
              <ButtonLink href={LINKS.bookDemo} target="_blank" rel="noreferrer" variant="light" className="w-full">
                Book a demo
              </ButtonLink>
              <ButtonLink href={LINKS.signIn} variant="ghost" className="w-full border border-white/15">
                Sign in
              </ButtonLink>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
