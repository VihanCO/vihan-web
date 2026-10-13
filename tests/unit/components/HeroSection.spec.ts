// tests/unit/components/HeroSection.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import HeroSection from '~/components/home/HeroSection.vue'
import { consultationPath } from '~/data/navigation'

const mockLocale = ref('fa')

const translations: Record<string, Record<string, string>> = {
  fa: {
    'hero.title': 'از داده تا تصمیم',
    'hero.description': 'ویهان برای کسب‌وکارها نرم‌افزار، اپلیکیشن و سامانه‌های هوش مصنوعی سفارشی می‌سازد؛ از تحلیل داده و بینایی ماشین تا پلتفرم‌های وب.',
    'hero.cta_primary': 'درخواست مشاوره',
    'hero.cta_secondary': 'مشاهده پروژه‌ها',
  },
  en: {
    'hero.title': 'From data to decisions',
    'hero.description': 'Vihan builds custom software, mobile apps and AI systems for businesses, from data analytics and computer vision to web platforms.',
    'hero.cta_primary': 'Request Consultation',
    'hero.cta_secondary': 'View Projects',
  },
}

vi.stubGlobal('useI18n', () => ({
  locale: mockLocale,
}))

vi.stubGlobal('useLocalePath', () => (path: string) => {
  return mockLocale.value === 'en' ? `/en${path}` : path
})

describe('HeroSection Component', () => {
  beforeEach(() => {
    mockLocale.value = 'fa'
  })

  it('renders a single h1 element containing the localized title', () => {
    const wrapper = mount(HeroSection, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => translations.fa[key] ?? key,
        },
      },
    })

    const h1Elements = wrapper.findAll('h1')
    expect(h1Elements).toHaveLength(1)
    expect(h1Elements[0].attributes('id')).toBe('hero-title')
    expect(h1Elements[0].text()).toBe('از داده تا تصمیم')
  })

  it('primary CTA links to localized contact path and never to tel: protocol', () => {
    const wrapper = mount(HeroSection, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => translations.fa[key] ?? key,
        },
      },
    })

    // Assert no tel: links exist in the entire hero section
    const telLinks = wrapper.findAll('a[href^="tel:"]')
    expect(telLinks).toHaveLength(0)

    // Primary CTA links to consultation path
    const primaryLink = wrapper.find(`a[href="${consultationPath}"]`)
    expect(primaryLink.exists()).toBe(true)
    expect(primaryLink.text()).toContain('درخواست مشاوره')
  })

  it('ensures no anchor <a> contains a nested <button> element', () => {
    const wrapper = mount(HeroSection, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => translations.fa[key] ?? key,
        },
      },
    })

    const allAnchors = wrapper.findAll('a')
    expect(allAnchors.length).toBeGreaterThan(0)
    allAnchors.forEach((a) => {
      expect(a.find('button').exists()).toBe(false)
    })
  })

  it('rendering the EN locale produces no Arabic-script characters in the hero DOM', () => {
    mockLocale.value = 'en'
    const wrapper = mount(HeroSection, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
        mocks: {
          $t: (key: string) => translations.en[key] ?? key,
        },
      },
    })

    const renderedText = wrapper.text()
    // Regular expression matching Arabic/Persian Unicode range
    const arabicPersianRegex = /[\u0600-\u06FF]/
    expect(arabicPersianRegex.test(renderedText)).toBe(false)
  })
})
