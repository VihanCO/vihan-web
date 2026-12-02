// tests/unit/components/HeroSection.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref, h } from 'vue'
import HeroSection from '~/components/home/HeroSection.vue'
import { consultationPath } from '~/data/navigation'

const mockLocale = ref('fa')

const translations: Record<string, Record<string, string>> = {
  fa: {
    'hero.badge': 'نسل جدید راهکارهای هوشمند',
    'hero.title': 'از داده تا {highlight}',
    'hero.title_highlight': 'تصمیم',
    'hero.description': 'ویهان برای کسب‌وکارها نرم‌افزار، اپلیکیشن و سامانه‌های هوش مصنوعی سفارشی می‌سازد؛ از تحلیل داده و بینایی ماشین تا پلتفرم‌های وب.',
    'hero.cta_primary': 'درخواست مشاوره',
    'hero.cta_secondary': 'مشاهده پروژه‌ها',
    'hero.status_label': 'هسته هوشمند',
    'hero.status_value': 'سیستم فعال',
    'hero.metric_1_value': '۹۹.۹٪',
    'hero.metric_1_label': 'پایداری و آپتایم',
    'hero.metric_2_value': 'اختصاصی',
    'hero.metric_2_label': 'معماری هوش مصنوعی',
    'hero.metric_3_value': '۲۴/۷',
    'hero.metric_3_label': 'پایش و پشتیبانی',
    'hero.scroll_down': 'اسکرول به بخش خدمات',
    'hero.visual_title': 'پایش هوشمند داده',
    'hero.visual_accuracy_value': '۹۹.۴٪',
    'hero.visual_accuracy_label': 'دقت پیش‌بینی مدل',
    'hero.visual_latency_value': '۱۲ms',
    'hero.visual_latency_label': 'پردازش بلادرنگ',
    'hero.visual_step_1': 'جمع‌آوری داده',
    'hero.visual_step_2': 'تحلیل عصبی',
    'hero.visual_step_3': 'تصمیم بهینه',
  },
  en: {
    'hero.badge': 'Next-Gen Intelligent Solutions',
    'hero.title': 'From data to {highlight}',
    'hero.title_highlight': 'decisions',
    'hero.description': 'Vihan builds custom software, mobile apps and AI systems for businesses, from data analytics and computer vision to web platforms.',
    'hero.cta_primary': 'Request Consultation',
    'hero.cta_secondary': 'View Projects',
    'hero.status_label': 'Core Engine',
    'hero.status_value': 'System online',
    'hero.metric_1_value': '99.9%',
    'hero.metric_1_label': 'System Uptime',
    'hero.metric_2_value': 'Custom',
    'hero.metric_2_label': 'Tailored AI Engine',
    'hero.metric_3_value': '24/7',
    'hero.metric_3_label': 'Active Monitoring',
    'hero.scroll_down': 'Scroll to capabilities',
    'hero.visual_title': 'Intelligent Data Stream',
    'hero.visual_accuracy_value': '99.4%',
    'hero.visual_accuracy_label': 'Model Precision',
    'hero.visual_latency_value': '12ms',
    'hero.visual_latency_label': 'Real-time Inference',
    'hero.visual_step_1': 'Data Ingestion',
    'hero.visual_step_2': 'Neural Analysis',
    'hero.visual_step_3': 'Smart Decision',
  },
}

vi.stubGlobal('useI18n', () => ({
  locale: mockLocale,
}))

vi.stubGlobal('useLocalePath', () => (path: string) => {
  return mockLocale.value === 'en' ? `/en${path}` : path
})

const I18nTStub = {
  props: ['keypath', 'tag'],
  setup(props: any, { slots }: any) {
    return () => {
      const locale = mockLocale.value
      const rawText = translations[locale][props.keypath] ?? props.keypath
      if (slots.highlight && rawText.includes('{highlight}')) {
        const parts = rawText.split('{highlight}')
        return h(props.tag || 'span', [parts[0], slots.highlight(), parts[1]])
      }
      return h(props.tag || 'span', rawText)
    }
  },
}

const getMountOptions = () => ({
  global: {
    stubs: {
      'NuxtLink': {
        template: '<a :href="to"><slot /></a>',
        props: ['to'],
      },
      'i18n-t': I18nTStub,
      'I18nT': I18nTStub,
    },
    mocks: {
      $t: (key: string) => translations[mockLocale.value][key] ?? key,
    },
  },
})

describe('HeroSection Component', () => {
  beforeEach(() => {
    mockLocale.value = 'fa'
  })

  it('renders a single h1 element containing the full localized sentence in fa and en including highlight', () => {
    mockLocale.value = 'fa'
    const wrapperFa = mount(HeroSection, getMountOptions())

    const h1ElementsFa = wrapperFa.findAll('h1')
    expect(h1ElementsFa).toHaveLength(1)
    expect(h1ElementsFa[0].attributes('id')).toBe('hero-title')
    expect(h1ElementsFa[0].text()).toContain('از داده تا')
    expect(h1ElementsFa[0].text()).toContain('تصمیم')

    mockLocale.value = 'en'
    const wrapperEn = mount(HeroSection, getMountOptions())

    const h1ElementsEn = wrapperEn.findAll('h1')
    expect(h1ElementsEn).toHaveLength(1)
    expect(h1ElementsEn[0].attributes('id')).toBe('hero-title')
    expect(h1ElementsEn[0].text()).toContain('From data to')
    expect(h1ElementsEn[0].text()).toContain('decisions')
  })

  it('primary CTA links to localized contact path and never to tel: protocol', () => {
    const wrapper = mount(HeroSection, getMountOptions())

    // Assert no tel: links exist in the entire hero section
    const telLinks = wrapper.findAll('a[href^="tel:"]')
    expect(telLinks).toHaveLength(0)

    // Primary CTA links to consultation path
    const primaryLink = wrapper.find(`a[href="${consultationPath}"]`)
    expect(primaryLink.exists()).toBe(true)
    expect(primaryLink.text()).toContain('درخواست مشاوره')
  })

  it('ensures no anchor <a> contains a nested <button> element', () => {
    const wrapper = mount(HeroSection, getMountOptions())

    const allAnchors = wrapper.findAll('a')
    expect(allAnchors.length).toBeGreaterThan(0)
    allAnchors.forEach((a) => {
      expect(a.find('button').exists()).toBe(false)
    })
  })

  it('rendering the EN locale produces no Arabic-script characters in the hero DOM', () => {
    mockLocale.value = 'en'
    const wrapper = mount(HeroSection, getMountOptions())

    const renderedText = wrapper.text()
    // Regular expression matching Arabic/Persian Unicode range
    const arabicPersianRegex = /[\u0600-\u06FF]/
    expect(arabicPersianRegex.test(renderedText)).toBe(false)
  })

  it('renders localized status texts in the floating card', () => {
    mockLocale.value = 'fa'
    const wrapperFa = mount(HeroSection, getMountOptions())
    expect(wrapperFa.text()).toContain('هسته هوشمند')
    expect(wrapperFa.text()).toContain('سیستم فعال')

    mockLocale.value = 'en'
    const wrapperEn = mount(HeroSection, getMountOptions())
    expect(wrapperEn.text()).toContain('Core Engine')
    expect(wrapperEn.text()).toContain('System online')
  })
})
