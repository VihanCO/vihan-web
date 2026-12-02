<!-- app/components/home/HeroSection.vue -->
<script setup lang="ts">
import { Sparkles, ArrowRight, MousePointer2, ChevronDown } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import HeroConsoleVisual from '~/components/home/HeroConsoleVisual.vue'
import { consultationPath } from '~/data/navigation'
import { useSafeLocalePath } from '~/composables/useSafeLocalePath'

const resolveLocalePath = useSafeLocalePath()
</script>

<template>
  <section
    id="hero"
    aria-labelledby="hero-title"
    class="relative min-h-svh w-full flex items-center justify-center pt-32 lg:pt-36 pb-16 md:pb-24 overflow-hidden bg-background"
  >
    <!-- پس‌زمینه شبکه‌ای (Grid Pattern) و افکت‌های نوری Aurora بدون بار blur روی GPU -->
    <div
      class="absolute inset-0 opacity-[0.12] dark:opacity-20 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,#000_70%,transparent_100%)] pointer-events-none"
    />
    <div
      class="absolute -top-36 -end-28 w-[28rem] md:w-[40rem] h-[28rem] md:h-[40rem] bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_22%,transparent)_0%,transparent_70%)] pointer-events-none"
    />
    <div
      class="absolute top-1/3 start-1/4 w-80 md:w-[30rem] h-80 md:h-[30rem] bg-[radial-gradient(circle,rgba(4,32,74,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(4,32,74,0.45)_0%,transparent_70%)] pointer-events-none"
    />
    <div
      class="absolute -bottom-32 -start-32 w-80 md:w-[34rem] h-80 md:h-[34rem] bg-[radial-gradient(circle,rgba(6,182,212,0.16)_0%,transparent_70%)] pointer-events-none"
    />

    <div
      class="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 relative z-10 w-full"
    >
      <!-- ستون متن‌ها و دکمه‌های اقدام (CTA) -->
      <div
        class="flex-1 flex flex-col items-start gap-6 lg:gap-8 text-start w-full lg:w-1/2"
      >
        <!-- برچسب بالا (Badge) -->
        <div
          class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 backdrop-blur-md text-primary text-xs md:text-sm font-bold shadow-xs"
        >
          <span class="relative flex h-2 w-2">
            <span
              class="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"
            />
            <span
              class="relative inline-flex rounded-full h-2 w-2 bg-primary"
            />
          </span>
          <Sparkles class="h-4 w-4" />
          <span>{{ $t('hero.badge') }}</span>
        </div>

        <!-- تیتر اصلی -->
        <h1
          id="hero-title"
          class="font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] rtl:leading-[1.35] ltr:tracking-tight text-foreground text-balance"
        >
          <i18n-t keypath="hero.title" tag="span">
            <template #highlight>
              <span class="relative inline-block mt-2">
                <span
                  class="bg-linear-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent"
                >
                  {{ $t('hero.title_highlight') }}
                </span>
                <svg
                  class="absolute inset-x-0 -bottom-2 w-full opacity-60 text-primary pointer-events-none"
                  viewBox="0 0 300 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 10.5C50 3 150 3 299 10.5"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                  />
                </svg>
              </span>
            </template>
          </i18n-t>
        </h1>

        <!-- توضیحات هیرو -->
        <p
          class="text-muted-foreground text-base sm:text-lg md:text-xl max-w-xl leading-relaxed"
        >
          {{ $t('hero.description') }}
        </p>

        <!-- دکمه‌های اکشن اصلی -->
        <div class="flex flex-wrap items-center gap-4 w-full sm:w-auto pt-2">
          <!-- دکمه تماس / مشاوره -->
          <Button
            as-child
            size="lg"
            class="w-full sm:w-auto h-14 md:h-16 px-8 md:px-10 rounded-full bg-primary text-primary-foreground font-black text-base md:text-lg gap-3 shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 motion-reduce:transform-none transition-all cursor-pointer group"
          >
            <NuxtLink :to="resolveLocalePath(consultationPath)">
              <span>{{ $t('hero.cta_primary') }}</span>
              <ArrowRight
                class="h-5 w-5 rtl:-scale-x-100 transition-transform group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5 motion-reduce:transform-none"
              />
            </NuxtLink>
          </Button>

          <!-- دکمه هدایت به پروژه‌ها -->
          <Button
            as-child
            variant="outline"
            size="lg"
            class="w-full sm:w-auto h-14 md:h-16 px-8 md:px-10 rounded-full border border-border/80 bg-background/60 hover:bg-secondary/60 text-foreground font-bold text-base md:text-lg gap-3 transition-all cursor-pointer hover:scale-105 active:scale-95 motion-reduce:transform-none"
          >
            <NuxtLink :to="resolveLocalePath('/projects')">
              <span>{{ $t('hero.cta_secondary') }}</span>
              <MousePointer2 class="h-4 w-4 text-muted-foreground" />
            </NuxtLink>
          </Button>
        </div>

        <!-- نوار متریک‌های سریع و اعتماد -->
        <div
          class="w-full max-w-xl mt-2 pt-6 border-t border-border/50 grid grid-cols-3 gap-4 sm:gap-6"
        >
          <div class="space-y-1">
            <p class="text-lg sm:text-xl md:text-2xl font-black text-foreground">
              {{ $t('hero.metric_1_value') }}
            </p>
            <p class="text-xs sm:text-sm text-muted-foreground font-medium">
              {{ $t('hero.metric_1_label') }}
            </p>
          </div>

          <div class="space-y-1 border-s border-border/50 ps-4 sm:ps-6">
            <p class="text-lg sm:text-xl md:text-2xl font-black text-primary">
              {{ $t('hero.metric_2_value') }}
            </p>
            <p class="text-xs sm:text-sm text-muted-foreground font-medium">
              {{ $t('hero.metric_2_label') }}
            </p>
          </div>

          <div class="space-y-1 border-s border-border/50 ps-4 sm:ps-6">
            <p class="text-lg sm:text-xl md:text-2xl font-black text-foreground">
              {{ $t('hero.metric_3_value') }}
            </p>
            <p class="text-xs sm:text-sm text-muted-foreground font-medium">
              {{ $t('hero.metric_3_label') }}
            </p>
          </div>
        </div>
      </div>

      <!-- ستون گرافیک بصری کنسول هوشمند AI -->
      <HeroConsoleVisual />
    </div>

    <!-- نشانگر اسکرول نرم به بخش بعدی -->
    <a
      href="#capabilities"
      :aria-label="$t('hero.scroll_down')"
      class="hidden md:flex absolute bottom-6 inset-x-0 mx-auto w-fit flex-col items-center gap-1.5 text-muted-foreground/70 hover:text-primary transition-colors z-10 group"
    >
      <span class="w-6 h-10 rounded-full border-2 border-current/40 group-hover:border-primary/60 flex items-start justify-center p-1.5 transition-colors">
        <span class="w-1.5 h-2.5 rounded-full bg-current animate-bounce motion-reduce:animate-none" />
      </span>
      <ChevronDown class="h-4 w-4 opacity-70 group-hover:translate-y-0.5 transition-transform" />
    </a>
  </section>
</template>
