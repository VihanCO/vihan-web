<!-- app/components/layout/LanguageSwitch.vue -->
<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ref, computed } from 'vue'
import { Button } from '~/components/ui/button'
import { languageOptions } from '~/data/navigation'
import { cn } from '~/lib/utils'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

let localeRef = ref('fa')
let setLocaleFn: (code: any) => any = (code: string) => {
  localeRef.value = code
}

try {
  // @ts-ignore
  if (typeof useI18n === 'function') {
    // @ts-ignore
    const i18n = useI18n()
    if (i18n?.locale) {
      localeRef = i18n.locale
    }
    if (i18n?.setLocale) {
      setLocaleFn = i18n.setLocale
    }
  }
} catch {
  // Fallback for non-Nuxt contexts (e.g. testing)
}

import type { LanguageOption } from '~/types'

const targetLanguage = computed<LanguageOption>(() => {
  const current = localeRef.value
  const targetCode = current === 'fa' ? 'en' : 'fa'
  const found = languageOptions.find((opt) => opt.code === targetCode)
  return found || (languageOptions[1] as LanguageOption)
})

const isSwitching = ref(false)

const switchLanguage = async () => {
  if (isSwitching.value) return
  isSwitching.value = true
  try {
    await setLocaleFn(targetLanguage.value.code)
  } finally {
    isSwitching.value = false
  }
}
</script>

<template>
  <Button
    variant="ghost"
    type="button"
    :aria-label="$t('nav.switch_language', { language: targetLanguage.label })"
    :title="$t('nav.switch_language', { language: targetLanguage.label })"
    :class="
      cn(
        'h-10 px-3 rounded-full cursor-pointer text-foreground hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring shrink-0 flex items-center justify-center gap-1.5',
        props.class
      )
    "
    @click="switchLanguage"
  >
    <span :lang="targetLanguage.code" class="text-xs font-bold uppercase tracking-wider">
      {{ targetLanguage.short }}
    </span>
  </Button>
</template>
