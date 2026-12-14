import { useState } from 'react'
import { CALCULATOR_LINK, NAV_ITEMS } from '@/config/site'
import { cn } from '@/lib/cn'
import { isNavMenu } from '@/types/navigation'
import { NavDropdown } from './NavDropdown'
import { NavHoverPill } from './NavHoverPill'
import { CALCULATOR_PILL_STYLES, NAV_ENTRY_STYLES } from './navStyles'

export function DesktopNav() {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null)

  return (
    <nav
      aria-label="Main"
      className="hidden items-center gap-1 lg:flex"
      onMouseLeave={() => setHoveredLabel(null)}
    >
      {NAV_ITEMS.map((item) => (
        <div
          key={item.label}
          className="relative"
          onMouseEnter={() => setHoveredLabel(item.label)}
        >
          {hoveredLabel === item.label && <NavHoverPill />}

          {isNavMenu(item) ? (
            <NavDropdown menu={item} />
          ) : (
            <a href={item.href} className={NAV_ENTRY_STYLES}>
              {item.label}
            </a>
          )}
        </div>
      ))}

      <a
        href={CALCULATOR_LINK.href}
        className={cn('ml-1 whitespace-nowrap px-2.5 py-1 text-sm', CALCULATOR_PILL_STYLES)}
      >
        {CALCULATOR_LINK.label}
      </a>
    </nav>
  )
}
