// tests/unit/components/ThemeToggle.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { reactive } from 'vue'
import ThemeToggle from '~/components/layout/ThemeToggle.vue'

const mockColorMode = reactive({
  value: 'light',
  preference: 'light',
})

vi.stubGlobal('useColorMode', () => mockColorMode)

describe('ThemeToggle Component', () => {
  beforeEach(() => {
    mockColorMode.value = 'light'
    mockColorMode.preference = 'light'
  })

  it('renders both Sun and Moon icons for hydration safety', () => {
    const wrapper = mount(ThemeToggle, {
      global: {
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    // Both SVGs must exist in the DOM (toggled visually via dark: CSS classes, avoiding v-if)
    const svgs = wrapper.findAll('svg')
    expect(svgs.length).toBe(2)

    // Sun icon should have dark:block class, Moon icon should have dark:hidden class
    const sunIcon = svgs.find((s) => s.classes().includes('hidden') && s.classes().includes('dark:block'))
    const moonIcon = svgs.find((s) => s.classes().includes('dark:hidden'))
    expect(sunIcon).toBeDefined()
    expect(moonIcon).toBeDefined()
  })

  it('toggles colorMode.preference upon user click', async () => {
    const wrapper = mount(ThemeToggle, {
      global: {
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    const button = wrapper.find('button')
    await button.trigger('click')
    expect(mockColorMode.preference).toBe('dark')

    mockColorMode.value = 'dark'
    await button.trigger('click')
    expect(mockColorMode.preference).toBe('light')
  })

  it('applies custom class passthrough properly', () => {
    const wrapper = mount(ThemeToggle, {
      props: {
        class: 'w-full h-11 mobile-custom-toggle',
      },
      global: {
        mocks: {
          $t: (key: string) => key,
        },
      },
    })

    const button = wrapper.find('button')
    expect(button.classes()).toContain('mobile-custom-toggle')
  })
})

