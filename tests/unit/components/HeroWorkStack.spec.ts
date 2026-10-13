// tests/unit/components/HeroWorkStack.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import HeroWorkStack from '~/components/home/HeroWorkStack.vue'

const mockLocale = ref('fa')

vi.stubGlobal('useI18n', () => ({
  locale: mockLocale,
}))

vi.stubGlobal('useLocalePath', () => (path: string) => {
  return mockLocale.value === 'en' ? `/en${path}` : path
})

const createProjects = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `project-${i + 1}`,
    title: { fa: `پروژه فارسی ${i + 1}`, en: `English Project ${i + 1}` },
    description: { fa: `توضیحات ${i + 1}`, en: `Description ${i + 1}` },
    category: i === 0 ? 'ai' : i === 1 ? 'web' : 'app',
    image: '/test.jpg',
    tags: ['Vue 3', 'Nuxt 4', 'Tailwind', 'FastAPI'],
    featured: true,
  }))
}

describe('HeroWorkStack Component', () => {
  beforeEach(() => {
    mockLocale.value = 'fa'
  })

  it('renders at most 3 cards even if more projects are provided', () => {
    const wrapper = mount(HeroWorkStack, {
      props: {
        projects: createProjects(5),
      },
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
      },
    })

    const links = wrapper.findAll('a')
    expect(links).toHaveLength(3)
  })

  it('renders localized title and resolved category per locale', async () => {
    mockLocale.value = 'fa'
    const wrapper = mount(HeroWorkStack, {
      props: {
        projects: createProjects(2),
      },
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
      },
    })

    expect(wrapper.text()).toContain('پروژه فارسی 1')
    expect(wrapper.text()).toContain('هوش مصنوعی')

    // Switch to English
    mockLocale.value = 'en'
    const enWrapper = mount(HeroWorkStack, {
      props: {
        projects: createProjects(2),
      },
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
      },
    })

    expect(enWrapper.text()).toContain('English Project 1')
    expect(enWrapper.text()).toContain('Artificial Intelligence')
  })

  it('ensures technology tags carry dir="ltr"', () => {
    const wrapper = mount(HeroWorkStack, {
      props: {
        projects: createProjects(1),
      },
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
      },
    })

    const tagElements = wrapper.findAll('[dir="ltr"]')
    expect(tagElements.length).toBeGreaterThan(0)
    // Only up to 3 tags rendered
    expect(tagElements).toHaveLength(3)
    expect(tagElements[0].text()).toBe('Vue 3')
    expect(tagElements[1].text()).toBe('Nuxt 4')
    expect(tagElements[2].text()).toBe('Tailwind')
  })

  it('links to the localized projects path', () => {
    mockLocale.value = 'en'
    const wrapper = mount(HeroWorkStack, {
      props: {
        projects: createProjects(1),
      },
      global: {
        stubs: {
          NuxtLink: {
            template: '<a :href="to"><slot /></a>',
            props: ['to'],
          },
        },
      },
    })

    const link = wrapper.find('a')
    expect(link.attributes('href')).toBe('/en/projects')
  })

  it('renders nothing for an empty list or undefined', () => {
    const stubs = {
      NuxtLink: {
        template: '<a :href="to"><slot /></a>',
        props: ['to'],
      },
    }
    const emptyWrapper = mount(HeroWorkStack, {
      props: {
        projects: [],
      },
      global: { stubs },
    })
    expect(emptyWrapper.html()).toBe('<!--v-if-->')

    const undefinedWrapper = mount(HeroWorkStack, {
      props: {
        projects: undefined,
      },
      global: { stubs },
    })
    expect(undefinedWrapper.html()).toBe('<!--v-if-->')
  })
})
