// tests/unit/lib/projects.spec.ts
import { describe, it, expect } from 'vitest'
import { pickShowcaseProjects } from '~/lib/projects'
import type { Project } from '~/types'

const createMockProject = (
  id: string,
  category: 'ai' | 'web' | 'app' | 'dashboard',
  featured = false
): Project => ({
  id,
  title: { fa: `پروژه ${id}`, en: `Project ${id}` },
  description: { fa: `توضیحات ${id}`, en: `Description ${id}` },
  category,
  image: '/images/test.jpg',
  tags: ['Vue', 'Nuxt'],
  featured,
})

describe('pickShowcaseProjects logic', () => {
  it('returns empty array for undefined, null, empty inputs, or limit <= 0', () => {
    expect(pickShowcaseProjects(undefined)).toEqual([])
    // @ts-expect-error testing null input
    expect(pickShowcaseProjects(null)).toEqual([])
    expect(pickShowcaseProjects([])).toEqual([])
    expect(pickShowcaseProjects([createMockProject('1', 'ai', true)], 0)).toEqual([])
    expect(pickShowcaseProjects([createMockProject('1', 'ai', true)], -1)).toEqual([])
  })

  it('never mutates the original input array', () => {
    const list: Project[] = [
      createMockProject('1', 'ai', true),
      createMockProject('2', 'web', false),
      createMockProject('3', 'app', true),
    ]
    const originalCopy = JSON.parse(JSON.stringify(list))

    const result = pickShowcaseProjects(list, 2)
    expect(list).toEqual(originalCopy)
    expect(result).not.toBe(list)
  })

  it('respects the limit parameter and defaults to 3', () => {
    const list: Project[] = [
      createMockProject('1', 'ai', true),
      createMockProject('2', 'web', true),
      createMockProject('3', 'app', true),
      createMockProject('4', 'dashboard', true),
    ]

    const defaultResult = pickShowcaseProjects(list)
    expect(defaultResult).toHaveLength(3)

    const limitedResult = pickShowcaseProjects(list, 2)
    expect(limitedResult).toHaveLength(2)

    const singleResult = pickShowcaseProjects(list, 1)
    expect(singleResult).toHaveLength(1)
  })

  it('prioritizes featured projects and prefers distinct category values', () => {
    const list: Project[] = [
      createMockProject('ai-1', 'ai', true),
      createMockProject('ai-2', 'ai', true),
      createMockProject('web-1', 'web', true),
      createMockProject('app-1', 'app', false),
    ]

    const result = pickShowcaseProjects(list, 3)
    expect(result).toHaveLength(3)
    // First should be ai-1 (featured, category ai)
    expect(result[0].id).toBe('ai-1')
    // Second should be web-1 (featured, category web)
    expect(result[1].id).toBe('web-1')
    // Third distinct category: app-1 is a new distinct category from non-featured
    expect(result[2].id).toBe('app-1')

    const categories = result.map((p) => p.category)
    expect(categories).toEqual(['ai', 'web', 'app'])
  })

  it('fills with remaining featured projects when not enough distinct categories exist', () => {
    const list: Project[] = [
      createMockProject('ai-1', 'ai', true),
      createMockProject('ai-2', 'ai', true),
      createMockProject('ai-3', 'ai', true),
    ]

    const result = pickShowcaseProjects(list, 3)
    expect(result).toHaveLength(3)
    expect(result.map((p) => p.id)).toEqual(['ai-1', 'ai-2', 'ai-3'])
  })

  it('fills with remaining non-featured projects when limit is larger than available distinct categories', () => {
    const list: Project[] = [
      createMockProject('ai-1', 'ai', false),
      createMockProject('ai-2', 'ai', false),
    ]

    const result = pickShowcaseProjects(list, 2)
    expect(result).toHaveLength(2)
    expect(result.map((p) => p.id)).toEqual(['ai-1', 'ai-2'])
  })
})
