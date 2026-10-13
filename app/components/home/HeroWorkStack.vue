<!-- app/components/home/HeroWorkStack.vue -->
<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'
import { projectCategories } from '~/data/projects'
import { useLocalized } from '~/composables/useLocalized'
import { cn } from '~/lib/utils'

interface LocalizedText {
  fa: string
  en: string
}

interface ProjectData {
  id: string
  title: LocalizedText
  category: string
  tags?: string[]
  [key: string]: any
}

interface Props {
  projects?: ProjectData[]
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

const { l } = useLocalized()

let localePathFn: ((path: string) => string) | undefined
try {
  // @ts-ignore
  if (typeof useLocalePath === 'function') {
    localePathFn = useLocalePath()
  }
} catch {
  // Graceful fallback in isolated test environments
}

const resolveLocalePath = (path: string) => {
  if (typeof localePathFn === 'function') {
    return localePathFn(path)
  }
  return path
}

const displayProjects = computed(() => {
  return (props.projects ?? []).slice(0, 3)
})

const shiftClasses = ['ms-0', 'ms-8', 'ms-16']

const getCategoryLabel = (categoryId: string) => {
  const matched = projectCategories.find((c) => c.id === categoryId)
  return matched ? l(matched.label) : categoryId
}
</script>

<template>
  <div
    v-if="displayProjects.length > 0"
    :class="cn('flex flex-col w-full', props.class)"
  >
    <NuxtLink
      v-for="(project, idx) in displayProjects"
      :key="project.id"
      :to="resolveLocalePath('/projects')"
      :class="[
        'block rounded-2xl border border-border/60 bg-card/70 backdrop-blur-xl p-5 shadow-lg shadow-primary/5 transition-colors hover:border-border hover:bg-card/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both motion-reduce:animate-none',
        idx > 0 ? '-mt-3' : '',
        shiftClasses[idx] ?? 'ms-0',
      ]"
      :style="{ animationDelay: `${(idx + 1) * 120}ms` }"
    >
      <div class="flex flex-col gap-2.5">
        <div class="flex items-center justify-between gap-2">
          <span
            class="inline-flex items-center text-xs font-medium text-primary px-2.5 py-0.5 rounded-full bg-primary/10"
          >
            {{ getCategoryLabel(project.category) }}
          </span>
        </div>

        <h2 class="text-base sm:text-lg font-bold text-foreground">
          {{ l(project.title) }}
        </h2>

        <div
          v-if="project.tags?.length"
          class="flex flex-wrap items-center gap-1.5 pt-1"
        >
          <span
            v-for="tag in (project.tags ?? []).slice(0, 3)"
            :key="tag"
            dir="ltr"
            class="text-xs px-2 py-0.5 rounded-md border border-border/60 text-muted-foreground font-mono"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>
