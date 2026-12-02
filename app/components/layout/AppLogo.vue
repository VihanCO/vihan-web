<!-- app/components/layout/AppLogo.vue -->
<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ref, computed } from 'vue'
import { siteConfig } from '~/data/site-config'
import { cn } from '~/lib/utils'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

let localeRef = ref('fa')
try {
  // @ts-ignore
  if (typeof useI18n === 'function') {
    // @ts-ignore
    const i18n = useI18n()
    if (i18n?.locale) {
      localeRef = i18n.locale
    }
  }
} catch {
  // Fallback for non-Nuxt contexts (e.g. testing)
}

let resolveLocalePath = (path: string) => path
try {
  // @ts-ignore
  if (typeof useLocalePath === 'function') {
    // @ts-ignore
    resolveLocalePath = useLocalePath()
  }
} catch {
  // Fallback for non-Nuxt contexts
}

const altText = computed(() => {
  return localeRef.value === 'fa' ? siteConfig.legalName.fa : siteConfig.legalName.en
})
</script>

<template>
  <NuxtLink
    :to="resolveLocalePath('/')"
    :class="
      cn(
        'flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg transition-opacity hover:opacity-90',
        props.class
      )
    "
  >
    <!-- TODO: Add explicit width and height attributes when intrinsic image dimensions are standardized -->
    <img
      src="/logo.svg"
      :alt="altText"
      class="h-8 lg:h-9 w-auto dark:hidden object-contain"
      loading="eager"
    />
    <img
      src="/logo-dark.svg"
      :alt="altText"
      class="h-8 lg:h-9 w-auto hidden dark:block object-contain"
      loading="eager"
    />
  </NuxtLink>
</template>

