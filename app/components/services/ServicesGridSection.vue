<!-- app/components/services/ServicesGridSection.vue -->
<script setup lang="ts">
import {
  Cpu,
  Globe,
  Smartphone,
  BarChart3,
  CircleCheck,
  ArrowLeft,
} from '@lucide/vue'
import { services } from '~/data/services'
import { useLocalized } from '~/composables/useLocalized'
import { getServiceColorClasses } from '~/lib/service-theme'

const { l } = useLocalized()
const localePath = useLocalePath()

const iconMap: Record<string, any> = {
  Cpu,
  Globe,
  Smartphone,
  ChartColumn: BarChart3,
  BarChart3,
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
      <div
        v-for="service in (services ?? [])"
        :key="service?.id"
        class="group p-8 sm:p-10 rounded-[2.5rem] bg-card/50 backdrop-blur-xl border border-border/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between"
        :class="[
          getServiceColorClasses(service?.color || 'blue').hoverGlow,
          getServiceColorClasses(service?.color || 'blue').border,
        ]"
      >
        <div>
          <div class="flex items-start justify-between mb-8">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
              :class="getServiceColorClasses(service?.color || 'blue').bg"
            >
              <component :is="iconMap[service?.icon || 'Cpu'] || Cpu" class="h-8 w-8" />
            </div>

            <span
              class="px-3.5 py-1.5 rounded-full text-xs font-black tracking-widest uppercase border"
              :class="getServiceColorClasses(service?.color || 'blue').badge"
            >
              SERVICE {{ service?.serviceNumber || '01' }}
            </span>
          </div>

          <h2 class="text-2xl sm:text-3xl font-black text-foreground mb-4 group-hover:text-primary transition-colors">
            {{ service?.title ? l(service.title) : '' }}
          </h2>

          <p class="text-muted-foreground text-base leading-relaxed mb-8">
            {{ service?.description ? l(service.description) : '' }}
          </p>

          <div class="pt-6 border-t border-border/50 mb-8 space-y-4">
            <h3 class="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              {{ $t('services_page.features_heading') }}
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                v-for="(feat, idx) in (service?.features ?? [])"
                :key="idx"
                class="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/30 border border-border/40 text-xs sm:text-sm font-semibold text-foreground/90"
              >
                <CircleCheck class="h-4 w-4 text-primary shrink-0" />
                <span>{{ feat ? l(feat) : '' }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
          <span class="text-xs text-muted-foreground font-medium">
            {{ $t('services_page.guarantee') }}
          </span>

          <NuxtLink :to="localePath('/contact-us')" class="w-full sm:w-auto">
            <button
              type="button"
              class="w-full sm:w-auto h-11 px-6 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer group/btn"
            >
              <span>{{ $t('services_page.request_service') }}</span>
              <ArrowLeft class="h-4 w-4 rtl:group-hover/btn:-translate-x-1 ltr:rotate-180 ltr:group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
