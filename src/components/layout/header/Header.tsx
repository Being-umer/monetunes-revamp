import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Container, Logo } from '@/components/ui'
import { useEscapeKey, useLockBodyScroll, useMediaQuery, useScrolled } from '@/hooks'
import { cn } from '@/lib/cn'
import { EASE_OUT_EXPO } from '@/lib/motion'
import { DesktopNav } from './DesktopNav'
import { HeaderActions } from './HeaderActions'
import { MobileMenu } from './MobileMenu'

const MOBILE_MENU_ID = 'mobile-menu'

/** Floating glass "pill" navigation. It turns more solid once the page scrolls. */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isScrolled = useScrolled()
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  useEscapeKey(closeMenu, isMenuOpen)
  useLockBodyScroll(isMenuOpen)

  // The mobile menu has no meaning on desktop: close it if the window grows.
  useEffect(() => {
    if (isDesktop) closeMenu()
  }, [isDesktop, closeMenu])

  const isSolid = isScrolled || isMenuOpen

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4"
      >
        <Container>
          <div
            className={cn(
              'flex h-14 items-center gap-4 rounded-full border pl-5 pr-2 backdrop-blur-xl transition-all duration-300',
              isSolid
                ? 'border-white/10 bg-neutral-950/80 shadow-xl shadow-black/30'
                : 'border-white/15 bg-black/15',
            )}
          >
            <Logo />
            <DesktopNav />
            <HeaderActions
              isMenuOpen={isMenuOpen}
              onToggleMenu={() => setIsMenuOpen((open) => !open)}
              menuId={MOBILE_MENU_ID}
            />
          </div>
        </Container>
      </motion.header>

      {/* Rendered outside <header>: its transform and blur would trap this fixed panel. */}
      <MobileMenu id={MOBILE_MENU_ID} isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  )
}
