// tests/unit/components/LanguageSwitch.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import LanguageSwitch from '~/components/layout/LanguageSwitch.vue'

const mockLocale = ref('fa')
const mockSetLocale = vi.fn((code: string) => {
  mockLocale.value = code
})

vi.stubGlobal('useI18n', () => ({
  locale: mockLocale,
  setLocale: mockSetLocale,
}))

describe('LanguageSwitch Component', () => {
  beforeEach(() => {
    mockLocale.value = 'fa'
    mockSetLocale.mockClear()
  })

  it('displays target language short code and lang attribute when current locale is fa', () => {
    const wrapper = mount(LanguageSwitch, {
      global: {
        mocks: {
          $t: (key: string, params?: any) => `${key}:${JSON.stringify(params)}`,
        },
      },
    })

    const span = wrapper.find('span')
    expect(span.text()).toBe('EN')
    expect(span.attributes('lang')).toBe('en')
  })

  it('displays target language short code and lang attribute when current locale is en', async () => {
    mockLocale.value = 'en'
    const wrapper = mount(LanguageSwitch, {
      global: {
        mocks: {
          $t: (key: string, params?: any) => `${key}:${JSON.stringify(params)}`,
        },
      },
    })

    const span = wrapper.find('span')
    expect(span.text()).toBe('فا')
    expect(span.attributes('lang')).toBe('fa')
  })

  it('calls setLocale with target language code upon button click', async () => {
    const wrapper = mount(LanguageSwitch, {
      global: {
        mocks: {
          $t: (key: string, params?: any) => `${key}:${JSON.stringify(params)}`,
        },
      },
    })

    const button = wrapper.find('button')
    await button.trigger('click')

    expect(mockSetLocale).toHaveBeenCalledWith('en')
  })
})

