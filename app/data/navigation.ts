// app/data/navigation.ts
import type { NavItem, LanguageOption } from '~/types'

export const navItems: NavItem[] = [
  { id: 'home', labelKey: 'nav.home', to: '/' },
  { id: 'services', labelKey: 'nav.services', to: '/services' },
  { id: 'portfolio', labelKey: 'nav.portfolio', to: '/projects' },
  { id: 'about', labelKey: 'nav.about', to: '/about-us' },
  { id: 'contact', labelKey: 'nav.contact', to: '/contact-us' },
]

export const consultationPath = '/contact-us'

export const languageOptions: LanguageOption[] = [
  { code: 'fa', label: 'فارسی', short: 'فا' },
  { code: 'en', label: 'English', short: 'EN' },
]

