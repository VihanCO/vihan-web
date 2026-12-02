<!-- app/components/common/ScrollReveal.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Props {
  delay?: number
  yOffset?: number
}

const props = withDefaults(defineProps<Props>(), {
  delay: 0,
  yOffset: 32,
})

const targetRef = ref<HTMLElement | null>(null)
const isVisible = ref(true)
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (typeof window === 'undefined') return

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !('IntersectionObserver' in window) || !targetRef.value) {
    isVisible.value = true
    return
  }

  const rect = targetRef.value.getBoundingClientRect()
  if (rect.top < window.innerHeight * 0.92) {
    isVisible.value = true
    return
  }

  isVisible.value = false

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer?.disconnect()
          observer = null
          break
        }
      }
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px',
    }
  )

  observer.observe(targetRef.value)
})

onUnmounted(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <div
    ref="targetRef"
    class="transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none"
    :class="!isVisible ? 'will-change-[transform,opacity]' : ''"
    :style="{
      transitionDelay: `${props.delay}ms`,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translate3d(0, 0, 0) scale(1)' : `translate3d(0, ${props.yOffset}px, 0) scale(0.985)`,
    }"
  >
    <slot />
  </div>
</template>
