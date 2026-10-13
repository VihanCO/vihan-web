// app/composables/useNavbarScroll.ts
import { ref, computed, watch } from 'vue'
import { useWindowScroll } from '@vueuse/core'

export interface UseNavbarScrollOptions {
  scrolledAfter?: number
  hideAfter?: number
  tolerance?: number
}

export function useNavbarScroll(options: UseNavbarScrollOptions = {}) {
  const {
    scrolledAfter = 16,
    hideAfter = 160,
    tolerance = 8,
  } = options

  const { y } = useWindowScroll()
  const isScrolled = computed(() => y.value > scrolledAfter)
  const isHidden = ref(false)

  let lastY = y.value

  watch(y, (currentY) => {
    // Negative y on iOS rubber-band overscroll or top of page
    if (currentY <= 0) {
      isHidden.value = false
      lastY = Math.max(0, currentY)
      return
    }

    // Within top zone (y <= hideAfter), header should always be visible
    if (currentY <= hideAfter) {
      isHidden.value = false
      lastY = currentY
      return
    }

    const delta = currentY - lastY

    // Scrolling down by more than tolerance past hideAfter
    if (delta > tolerance) {
      isHidden.value = true
      lastY = currentY
    }
    // Scrolling up by more than tolerance
    else if (delta < -tolerance) {
      isHidden.value = false
      lastY = currentY
    }
  })

  return {
    isScrolled,
    isHidden,
    y,
  }
}

