<!-- app/components/about/AboutValuesSection.vue -->
<script setup lang="ts">
import { Compass, Cpu, ShieldCheck, Zap } from '@lucide/vue'
import { coreValues } from '~/data/about'
import { useLocalized } from '~/composables/useLocalized'

const { l } = useLocalized()

const iconMap: Record<string, any> = {
  Cpu,
  ShieldCheck,
  Zap,
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 lg:px-8 w-full">
    <div class="text-center max-w-2xl mx-auto mb-14 space-y-3">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
        <Compass class="h-3.5 w-3.5" />
        <span>{{ $t('about_page.values_badge') }}</span>
      </div>
      <h2 class="text-3xl sm:text-4xl font-black text-foreground">
        {{ $t('about_page.values_title') }}
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-start">
      <div
        v-for="(val, idx) in coreValues"
        :key="idx"
        class="p-8 rounded-[2.5rem] bg-card/50 backdrop-blur-md border border-border/60 hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-300 space-y-4"
      >
        <div class="p-4 rounded-2xl bg-primary/10 text-primary w-fit">
          <component :is="iconMap[val.icon] || Cpu" class="h-7 w-7" />
        </div>
        <h3 class="text-xl font-black text-foreground">
          {{ l(val.title) }}
        </h3>
        <p class="text-muted-foreground text-sm leading-relaxed">
          {{ l(val.desc) }}
        </p>
      </div>
    </div>
  </section>
</template>
