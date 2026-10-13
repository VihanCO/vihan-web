<!-- app/components/layout/ThemeToggle.vue -->
<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Sun, Moon } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { cn } from '~/lib/utils'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

let colorMode: any = { value: 'light', preference: 'light' }
try {
  // @ts-ignore
  if (typeof useColorMode === 'function') {
    // @ts-ignore
    colorMode = useColorMode()
  }
} catch {
  // Fallback for non-Nuxt contexts (e.g. testing)
}

const toggleTheme = () => {
  if (colorMode) {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  }
}
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    type="button"
    :aria-label="$t('nav.toggle_theme')"
    :title="$t('nav.toggle_theme')"
    :class="
      cn(
        'h-10 w-10 rounded-full cursor-pointer text-foreground hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring shrink-0',
        props.class
      )
    "
    @click="toggleTheme"
  >
    <Sun class="h-4 w-4 hidden dark:block" />
    <Moon class="h-4 w-4 dark:hidden" />
  </Button>
</template>
