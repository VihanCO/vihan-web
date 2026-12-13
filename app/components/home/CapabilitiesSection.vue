<!-- app/components/home/CapabilitiesSection.vue -->
<script setup lang="ts">
import {
  Sparkle,
  ChartColumn,
  BrainCircuit,
  Cpu,
  DatabaseZap,
  ArrowUpLeft
} from '@lucide/vue'

import { capabilities } from '~/data/capabilities'
import { useLocalized } from '~/composables/useLocalized'

const { l } = useLocalized()
const localePath = useLocalePath()

const iconMap = {
  ChartColumn,
  BrainCircuit,
  Cpu,
  DatabaseZap,
} as const
</script>

<template>
  <section id="capabilities" class="w-full py-20 md:py-28 relative overflow-hidden bg-background">
    <!-- پترن و هاله پس‌زمینه -->
    <div
      class="absolute top-0 right-0 w-full h-full bg-[radial-gradient(40%_40%_at_50%_0%,var(--primary)_0%,transparent_100%)] opacity-[0.03] dark:opacity-[0.08] pointer-events-none"
    ></div>

    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <!-- هدر سکشن با خط مرزی پایین -->
      <div class="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-border/50 pb-10">
        <div class="space-y-4">
          <div class="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 w-fit">
            <Sparkle class="h-3.5 w-3.5 text-primary fill-primary" />
            <span class="text-primary font-bold text-xs uppercase tracking-widest">
              {{ $t('capabilities_section.badge') }}
            </span>
          </div>

          <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground leading-tight">
            {{ $t('capabilities_section.title_start') }} <br />
            <span class="text-primary">{{ $t('capabilities_section.title_highlight') }}</span>
          </h2>
        </div>

        <p class="text-muted-foreground max-w-md text-base md:text-lg leading-relaxed font-medium">
          {{ $t('capabilities_section.description') }}
        </p>
      </div>

      <!-- گرید ۴تایی کارت‌ها -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="item in capabilities"
          :key="item.id"
          class="group relative p-8 bg-gradient-to-br backdrop-blur-xl border rounded-[2.5rem] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.7),0_10px_30px_-15px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_10px_30px_-15px_rgba(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl overflow-hidden flex flex-col justify-between"
          :class="item.glazeCard"
        >
          <!-- هاله ملایم پس‌زمینه هنگام هاور -->
          <div
            class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br pointer-events-none"
            :class="item.glazeHover"
          ></div>

          <div class="relative z-10 flex flex-col h-full">
            <!-- آیکون بالا -->
            <div
              class="mb-8 p-4 border rounded-2xl w-fit transition-all duration-500 group-hover:shadow-lg group-hover:-rotate-6"
              :class="item.glazeIcon"
            >
              <component
                :is="iconMap[item.iconName]"
                class="h-8 w-8 transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <!-- عنوان و توضیح -->
            <h3 class="font-black text-xl xl:text-2xl min-h-[3.5rem] mb-4 group-hover:text-primary transition-colors">
              {{ l(item.title) }}
            </h3>

            <p class="text-muted-foreground leading-relaxed text-sm md:text-base mb-8 grow">
              {{ l(item.description) }}
            </p>

            <!-- لینک و دکمه کاوش سرویس -->
            <NuxtLink :to="localePath(`/services/${item.serviceId}`)" class="mt-auto">
              <div class="flex items-center justify-between cursor-pointer border-t border-border/50 pt-6 group/link">
                <span class="text-sm font-bold whitespace-nowrap text-foreground/75 group-hover:text-primary transition-colors">
                  {{ $t('capabilities_section.explore') }}
                </span>
                <div
                  class="p-2.5 rounded-full bg-secondary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                >
                  <ArrowUpLeft
                    class="h-4 w-4 transition-transform group-hover:scale-110 rtl:rotate-0 ltr:-rotate-90"
                  />
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
