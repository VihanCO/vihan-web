// tests/unit/lib/navigation.spec.ts
import { describe, it, expect } from 'vitest'
import { normalizePath, isNavItemActive } from '~/lib/navigation'

describe('navigation utility library', () => {
  describe('normalizePath', () => {
    it('normalizes empty strings and single slashes to root', () => {
      expect(normalizePath('')).toBe('/')
      expect(normalizePath('/')).toBe('/')
    })

    it('strips trailing slashes from paths', () => {
      expect(normalizePath('/services/')).toBe('/services')
      expect(normalizePath('/projects/')).toBe('/projects')
      expect(normalizePath('/en/')).toBe('/en')
      expect(normalizePath('/en/about-us/')).toBe('/en/about-us')
    })

    it('ensures leading slash if missing', () => {
      expect(normalizePath('services')).toBe('/services')
      expect(normalizePath('en/projects')).toBe('/en/projects')
    })

    it('cleans query parameters and URL hashes', () => {
      expect(normalizePath('/services?tab=web')).toBe('/services')
      expect(normalizePath('/projects/#featured')).toBe('/projects')
    })
  })

  describe('isNavItemActive', () => {
    it('matches root home route only when exact', () => {
      expect(isNavItemActive({ currentPath: '/', targetPath: '/', isHome: true })).toBe(true)
      expect(isNavItemActive({ currentPath: '/services', targetPath: '/', isHome: true })).toBe(false)
      expect(isNavItemActive({ currentPath: '/projects', targetPath: '/', isHome: true })).toBe(false)
    })

    it('matches localized home route (/en or /fa) only when exact', () => {
      expect(isNavItemActive({ currentPath: '/en', targetPath: '/en' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/en/services', targetPath: '/en' })).toBe(false)
      expect(isNavItemActive({ currentPath: '/fa', targetPath: '/fa' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/fa/about-us', targetPath: '/fa' })).toBe(false)
    })

    it('matches non-home routes exactly', () => {
      expect(isNavItemActive({ currentPath: '/services', targetPath: '/services' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/about-us', targetPath: '/about-us' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/contact-us', targetPath: '/contact-us' })).toBe(true)
    })

    it('matches sub-routes with trailing slash prefix', () => {
      expect(isNavItemActive({ currentPath: '/projects/ai-market-analyzer', targetPath: '/projects' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/services/web-development', targetPath: '/services' })).toBe(true)
    })

    it('does not falsely match routes sharing a prefix substring without slash boundary', () => {
      expect(isNavItemActive({ currentPath: '/projects-archived', targetPath: '/projects' })).toBe(false)
      expect(isNavItemActive({ currentPath: '/services-old', targetPath: '/services' })).toBe(false)
    })

    it('handles trailing slashes on currentPath or targetPath transparently', () => {
      expect(isNavItemActive({ currentPath: '/projects/', targetPath: '/projects' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/projects', targetPath: '/projects/' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/projects/sub/', targetPath: '/projects/' })).toBe(true)
    })

    it('supports localized nested sub-routes correctly', () => {
      expect(isNavItemActive({ currentPath: '/en/services/web', targetPath: '/en/services' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/en/projects/item', targetPath: '/en/projects' })).toBe(true)
      expect(isNavItemActive({ currentPath: '/en/contact-us', targetPath: '/en/services' })).toBe(false)
    })
  })
})

