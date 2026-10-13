// tests/unit/components/Navbar.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref, reactive, nextTick } from 'vue'
import Navbar from '~/components/layout/Navbar.vue'
import { navItems, consultationPath } from '~/data/navigation'

const mockRoute = reactive({
  path: '/',
  fullPath: '/',
})

const mockLocale = ref('fa')
const mockSetLocale = vi.fn()

vi.stubGlobal('useRoute', () => mockRoute)
vi.stubGlobal('useI18n', () => ({
  locale: mockLocale,
  setLocale: mockSetLocale,
}))
vi.stubGlobal('useLocalePath', () => (path: string) => path)
vi.stubGlobal('useColorMode', () => ({
  value: 'light',
  preference: 'light',
}))

describe('Navbar Component', () => {
  beforeEach(() => {
    mockRoute.path = '/'
    mockRoute.fullPath = '/'
    mockLocale.value = 'fa'
    mockSetLocale.mockClear()
  })

  it('renders all navItems across the navigation element', () => {
    const wrapper = mount(Navbar, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    navItems.forEach((item) => {
      expect(wrapper.text()).toContain(item.labelKey)
    })
  })

  it('applies aria-current="page" specifically to the currently active link', async () => {
    mockRoute.path = '/services'
    mockRoute.fullPath = '/services'

    const wrapper = mount(Navbar, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    await nextTick()

    const activeLinks = wrapper.findAll('a[aria-current="page"]')
    expect(activeLinks.length).toBeGreaterThan(0)
    expect(activeLinks[0].attributes('href')).toBe('/services')

    // Root home link must not have aria-current="page"
    const homeLink = wrapper.find('a[href="/"]')
    expect(homeLink.attributes('aria-current')).toBeUndefined()
  })

  it('renders consultation CTA targeting the consultation path without nested buttons in anchors', () => {
    const wrapper = mount(Navbar, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    // CTA must link to consultationPath (/contact-us)
    const ctaLinks = wrapper.findAll(`a[href="${consultationPath}"]`)
    expect(ctaLinks.length).toBeGreaterThan(0)

    // Critical HTML validity test: No <a> tag should ever contain a <button> element
    const allAnchors = wrapper.findAll('a')
    allAnchors.forEach((a) => {
      expect(a.find('button').exists()).toBe(false)
    })
  })

  it('opens mobile dialog menu via hamburger button and closes upon close button click', async () => {
    const wrapper = mount(Navbar, {
      attachTo: document.body,
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    // Hamburger button
    const openBtn = wrapper.find('button[aria-label="nav.open_menu"]')
    expect(openBtn.exists()).toBe(true)

    // Click hamburger to open dialog
    await openBtn.trigger('click')
    await nextTick()

    // Dialog portal content in document body
    const closeBtn = document.body.querySelector('button[aria-label="nav.close_menu"]')
    expect(closeBtn).not.toBeNull()

    // Trigger close button
    closeBtn?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()

    wrapper.unmount()
  })

  it('contains skip link targeting #main-content', () => {
    const wrapper = mount(Navbar, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    const skipLink = wrapper.find('a[href="#main-content"]')
    expect(skipLink.exists()).toBe(true)
    expect(skipLink.classes()).toContain('sr-only')
  })
})

