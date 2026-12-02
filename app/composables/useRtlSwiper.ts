// app/composables/useRtlSwiper.ts
import { ref, computed } from 'vue'
import type { Swiper as SwiperType } from 'swiper'
import { useLocalized } from '~/composables/useLocalized'

/**
 * Shared RTL/LTR-aware Swiper controller for carousel sections.
 */
export function useRtlSwiper() {
  const { l, currentLocale } = useLocalized()
  const swiperInstance = ref<SwiperType | null>(null)
  const isRTL = computed(() => currentLocale.value === 'fa')

  const onSwiperInit = (swiper: SwiperType) => {
    swiperInstance.value = swiper
  }

  const handlePrev = () => {
    if (isRTL.value) {
      swiperInstance.value?.slideNext()
    } else {
      swiperInstance.value?.slidePrev()
    }
  }

  const handleNext = () => {
    if (isRTL.value) {
      swiperInstance.value?.slidePrev()
    } else {
      swiperInstance.value?.slideNext()
    }
  }

  return {
    l,
    currentLocale,
    isRTL,
    onSwiperInit,
    handlePrev,
    handleNext,
  }
}
