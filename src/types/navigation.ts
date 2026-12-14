export interface NavLinkItem {
  label: string
  href: string
}

export interface NavMenuItem {
  label: string
  items: NavLinkItem[]
}

export type NavItem = NavLinkItem | NavMenuItem

export function isNavMenu(item: NavItem): item is NavMenuItem {
  return 'items' in item
}
