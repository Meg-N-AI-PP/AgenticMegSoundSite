import type { ExternalLinkKey } from './site'

export interface NavItem {
  label: string
  href?: string
  external?: ExternalLinkKey
}

/** Main navigation after the Services mega menu (plan section 03). */
export const mainNav: NavItem[] = [
  { label: 'MAI', external: 'mai' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Insights & Blog', external: 'd365vn' },
  { label: 'About Us', href: '/about' },
]
