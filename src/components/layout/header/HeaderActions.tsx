import { ButtonLink, MenuToggle } from '@/components/ui'
import { LINKS } from '@/config/site'

interface HeaderActionsProps {
  isMenuOpen: boolean
  onToggleMenu: () => void
  menuId: string
}

export function HeaderActions({ isMenuOpen, onToggleMenu, menuId }: HeaderActionsProps) {
  return (
    <div className="ml-auto flex shrink-0 items-center gap-1.5">
      {/* Desktop */}
      <div className="hidden items-center gap-1 lg:flex">
        <ButtonLink href={LINKS.signIn} variant="ghost" size="sm">
          Sign in
        </ButtonLink>
        <ButtonLink href={LINKS.signUp} variant="ghost" size="sm">
          Sign up
        </ButtonLink>
        <ButtonLink href={LINKS.bookDemo} target="_blank" rel="noreferrer" size="sm" className="ml-1">
          Book a demo
        </ButtonLink>
      </div>

      {/* Mobile and tablet */}
      <ButtonLink href={LINKS.signUp} variant="light" size="sm" className="lg:hidden">
        Sign up
      </ButtonLink>
      <MenuToggle
        isOpen={isMenuOpen}
        onToggle={onToggleMenu}
        controls={menuId}
        className="lg:hidden"
      />
    </div>
  )
}
