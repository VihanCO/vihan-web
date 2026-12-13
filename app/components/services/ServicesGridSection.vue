<!-- app/components/services/ServicesGridSection.vue -->
<script setup lang="ts">
import {
  Cpu,
  Globe,
  Smartphone,
  BarChart3,
  CircleCheck,
  ArrowLeft,
  Radio,
  ShieldCheck,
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
  Radio,
  ShieldCheck,
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
      <div
        v-for="service in (services ?? [])"
        :key="service?.id"
        class="group relative p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-br backdrop-blur-xl border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.65),0_12px_36px_-15px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_16px_40px_-15px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden flex flex-col justify-between"
        :class="[
          getServiceColorClasses(service?.color || 'blue').glazeCard,
          getServiceColorClasses(service?.color || 'blue').hoverGlow,
        ]"
      >
        <!-- هاله نوری ملایم هنگام هاور -->
        <div
          class="absolute -top-20 -start-20 w-64 h-64 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          :class="getServiceColorClasses(service?.color || 'blue').glazeRadial"
        ></div>

        <div class="relative z-10">
          <NuxtLink
            :to="localePath(`/services/${service?.id}`)"
            class="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
          >
            <!-- آیکون لعابی -->
            <div class="mb-7">
              <div
                class="w-16 h-16 rounded-2xl border flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-lg"
                :class="getServiceColorClasses(service?.color || 'blue').glazeIcon"
              >
                <component :is="iconMap[service?.icon || 'Cpu'] || Cpu" class="h-8 w-8" />
              </div>
            </div>

            <h2 class="text-2xl sm:text-3xl font-black text-foreground mb-4 min-h-[4rem] group-hover:text-primary transition-colors">
              {{ service?.title ? l(service.title) : '' }}
            </h2>

            <p class="text-muted-foreground text-base leading-relaxed mb-8">
              {{ service?.description ? l(service.description) : '' }}
            </p>
          </NuxtLink>

          <div class="pt-6 border-t border-border/40 mb-8 space-y-4">
            <h3 class="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              {{ $t('services_page.features_heading') }}
            </h3>
            <div class="flex flex-wrap gap-2.5">
              <div
                v-for="(feat, idx) in (service?.features ?? [])"
                :key="idx"
                class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-background/60 dark:bg-background/35 border border-border/50 group-hover:border-primary/25 text-xs sm:text-sm font-semibold text-foreground/90 transition-colors"
              >
                <CircleCheck class="h-4 w-4 text-primary shrink-0" />
                <span>{{ feat ? l(feat) : '' }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="relative z-10 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
          <NuxtLink
            :to="localePath('/contact-us')"
            class="text-xs text-muted-foreground hover:text-primary font-medium transition-colors"
          >
            {{ $t('services_page.request_service') }}
          </NuxtLink>

          <NuxtLink :to="localePath(`/services/${service?.id}`)" class="w-full sm:w-auto shrink-0">
            <button
              type="button"
              class="w-full sm:w-auto h-11 px-6 rounded-full bg-primary/10 text-primary border border-primary/25 hover:bg-primary hover:text-primary-foreground font-bold text-xs whitespace-nowrap flex items-center justify-center gap-2 transition-all cursor-pointer group/btn"
            >
              <span>{{ $t('service_detail.view_details') }}</span>
              <ArrowLeft class="h-4 w-4 rtl:group-hover/btn:-translate-x-1 ltr:rotate-180 ltr:group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
