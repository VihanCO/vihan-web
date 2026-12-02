<!-- app/components/services/ServicesWorkflowSection.vue -->
<script setup lang="ts">
import { Workflow, Search, PenTool, Code2, Rocket } from '@lucide/vue'
import { workflowSteps } from '~/data/services'
import { useLocalized } from '~/composables/useLocalized'

const { l } = useLocalized()

const iconMap: Record<string, any> = {
  Search,
  PenTool,
  Code2,
  Rocket,
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="rounded-[3rem] border border-border/60 bg-secondary/20 dark:bg-card/40 backdrop-blur-2xl p-8 sm:p-12 lg:p-16">
      <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
          <Workflow class="h-3.5 w-3.5" />
          <span>{{ $t('services_page.workflow_badge') }}</span>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
          {{ $t('services_page.workflow_title_start') }} <span class="text-primary">{{ $t('services_page.workflow_title_highlight') }}</span>
        </h2>
        <p class="text-muted-foreground text-sm sm:text-base">
          {{ $t('services_page.workflow_description') }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="step in (workflowSteps ?? [])"
          :key="step?.step"
          class="relative p-6 rounded-3xl bg-background/60 border border-border/60 hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
        >
          <div>
            <div class="flex items-center justify-between mb-6">
              <div class="p-3.5 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <component :is="iconMap[step?.icon] || Search" class="h-6 w-6" />
              </div>
              <span class="text-2xl font-black text-muted-foreground/40 tabular-nums">
                {{ step?.step }}
              </span>
            </div>
            <h3 class="text-lg font-black text-foreground mb-3 group-hover:text-primary transition-colors">
              {{ step?.title ? l(step.title) : '' }}
            </h3>
            <p class="text-muted-foreground text-xs sm:text-sm leading-relaxed">
              {{ step?.desc ? l(step.desc) : '' }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
