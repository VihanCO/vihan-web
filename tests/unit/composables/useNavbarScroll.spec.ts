// tests/unit/composables/useNavbarScroll.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref, nextTick } from 'vue'
import { useNavbarScroll } from '~/composables/useNavbarScroll'

const mockY = ref(0)

vi.mock('@vueuse/core', async () => {
  const actual = await vi.importActual<any>('@vueuse/core')
  return {
    ...actual,
    useWindowScroll: () => ({
      y: mockY,
      x: ref(0),
    }),
  }
})

describe('useNavbarScroll Composable', () => {
  beforeEach(() => {
    mockY.value = 0
  })

  it('initializes at top of page with isScrolled=false and isHidden=false', () => {
    const { isScrolled, isHidden } = useNavbarScroll({ scrolledAfter: 16, hideAfter: 160 })
    expect(isScrolled.value).toBe(false)
    expect(isHidden.value).toBe(false)
  })

  it('sets isScrolled=true once scroll position exceeds scrolledAfter threshold', async () => {
    const { isScrolled } = useNavbarScroll({ scrolledAfter: 16, hideAfter: 160 })

    mockY.value = 10
    await nextTick()
    expect(isScrolled.value).toBe(false)

    mockY.value = 25
    await nextTick()
    expect(isScrolled.value).toBe(true)
  })

  it('keeps isHidden=false while within the top zone (y <= hideAfter)', async () => {
    const { isHidden } = useNavbarScroll({ scrolledAfter: 16, hideAfter: 160, tolerance: 8 })

    mockY.value = 50
    await nextTick()
    expect(isHidden.value).toBe(false)

    mockY.value = 150
    await nextTick()
    expect(isHidden.value).toBe(false)
  })

  it('hides header on down-scroll exceeding tolerance past hideAfter threshold', async () => {
    const { isHidden } = useNavbarScroll({ scrolledAfter: 16, hideAfter: 160, tolerance: 8 })

    mockY.value = 165
    await nextTick()

    // Scroll down by 20px (delta > tolerance 8) past 160px
    mockY.value = 185
    await nextTick()
    expect(isHidden.value).toBe(true)
  })

  it('ignores minor scroll deltas within tolerance', async () => {
    mockY.value = 170
    const { isHidden } = useNavbarScroll({ scrolledAfter: 16, hideAfter: 160, tolerance: 8 })
    expect(isHidden.value).toBe(false)

    // Minor scroll of 4px (delta 4 <= tolerance 8)
    mockY.value = 174
    await nextTick()
    expect(isHidden.value).toBe(false)
  })

  it('reveals header on upward scroll exceeding tolerance', async () => {
    const { isHidden } = useNavbarScroll({ scrolledAfter: 16, hideAfter: 160, tolerance: 8 })

    mockY.value = 160
    await nextTick()

    mockY.value = 220
    await nextTick()
    expect(isHidden.value).toBe(true)

    // Upward scroll by 15px (delta < -tolerance -8)
    mockY.value = 205
    await nextTick()
    expect(isHidden.value).toBe(false)
  })

  it('ensures header is never hidden on negative y values (iOS rubber-band effect)', async () => {
    const { isHidden } = useNavbarScroll({ scrolledAfter: 16, hideAfter: 160, tolerance: 8 })

    mockY.value = 200
    await nextTick()

    mockY.value = 220
    await nextTick()
    expect(isHidden.value).toBe(true)

    // Bounce overscroll to negative
    mockY.value = -20
    await nextTick()
    expect(isHidden.value).toBe(false)
  })
})
