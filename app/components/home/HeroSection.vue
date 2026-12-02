<!-- app/components/home/HeroSection.vue -->
<script setup lang="ts">
import {
  Sparkles,
  ArrowRight,
  MousePointer2,
  Cpu,
  ChevronDown,
  Database,
  BrainCircuit,
  Zap,
  Activity
} from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { consultationPath } from '~/data/navigation'

let localePathFn: ((path: string) => string) | undefined
try {
  // @ts-ignore
  if (typeof useLocalePath === 'function') {
    localePathFn = useLocalePath()
  }
} catch {
  // Graceful fallback for test environments
}

const resolveLocalePath = (path: string) => {
  if (typeof localePathFn === 'function') {
    return localePathFn(path)
  }
  return path
}
</script>

<template>
  <section
    id="hero"
    aria-labelledby="hero-title"
    class="relative min-h-svh w-full flex items-center justify-center pt-32 lg:pt-36 pb-16 md:pb-24 overflow-hidden bg-background"
  >
    <!-- پس‌زمینه شبکه‌ای (Grid Pattern) و افکت‌های نوری Aurora -->
    <div
      class="absolute inset-0 opacity-[0.12] dark:opacity-20 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,#000_70%,transparent_100%)] pointer-events-none"
    />
    <div
      class="absolute -top-36 -end-28 w-[26rem] md:w-[36rem] h-[26rem] md:h-[36rem] bg-primary/20 dark:bg-primary/25 rounded-full blur-[130px] pointer-events-none"
    />
    <div
      class="absolute top-1/3 start-1/4 w-72 md:w-[26rem] h-72 md:h-[26rem] bg-[#04204a]/[0.07] dark:bg-[#04204a]/45 rounded-full blur-[120px] pointer-events-none"
    />
    <div
      class="absolute -bottom-32 -start-32 w-80 md:w-[30rem] h-80 md:h-[30rem] bg-cyan-500/15 dark:bg-cyan-400/15 rounded-full blur-[130px] pointer-events-none"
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
      <div
        class="flex-1 relative w-full flex items-center justify-center lg:justify-end"
      >
        <div
          class="relative w-full max-w-md lg:max-w-[30rem] py-6"
        >
          <!-- کارت شناور بالا: دقت پیش‌بینی -->
          <div
            class="hidden sm:flex absolute -top-2 -start-4 z-20 bg-card/85 dark:bg-card/80 backdrop-blur-xl border border-primary/25 px-4 py-3 rounded-2xl shadow-xl shadow-primary/10 items-center gap-3"
          >
            <div class="p-2 bg-primary/15 rounded-xl text-primary">
              <BrainCircuit class="h-5 w-5" />
            </div>
            <div>
              <p class="text-[11px] text-muted-foreground font-semibold">
                {{ $t('hero.visual_accuracy_label') }}
              </p>
              <p class="font-black text-sm text-foreground">
                {{ $t('hero.visual_accuracy_value') }}
              </p>
            </div>
          </div>

          <!-- کارت اصلی شیشه‌ای داشبورد داده و هوش مصنوعی -->
          <div
            class="relative z-10 rounded-[2rem] bg-gradient-to-br from-card/90 via-card/75 to-primary/[0.06] dark:from-card/80 dark:via-card/65 dark:to-primary/[0.12] backdrop-blur-2xl border border-primary/20 p-6 sm:p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.75),0_24px_60px_-15px_rgba(0,180,200,0.18)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-15px_rgba(0,0,0,0.6)] space-y-6"
          >
            <!-- هدر کنسول -->
            <div class="flex items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <div class="p-2.5 rounded-2xl bg-primary/15 border border-primary/25 text-primary">
                  <Cpu class="h-5 w-5 animate-pulse motion-reduce:animate-none" />
                </div>
                <div>
                  <p class="text-[11px] text-muted-foreground font-bold uppercase tracking-wider">
                    {{ $t('hero.status_label') }}
                  </p>
                  <p class="text-sm font-black text-foreground">
                    {{ $t('hero.visual_title') }}
                  </p>
                </div>
              </div>

              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
                <span>{{ $t('hero.status_value') }}</span>
              </span>
            </div>

            <!-- نمودار موجی جریان داده (SVG) -->
            <div class="relative rounded-2xl bg-background/60 dark:bg-background/40 border border-border/50 p-4 overflow-hidden">
              <div class="flex items-center justify-between mb-2">
                <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Activity class="h-3.5 w-3.5 text-primary" />
                  <span>AI Pipeline</span>
                </span>
                <span class="text-xs font-bold text-primary">Live</span>
              </div>

              <svg viewBox="0 0 360 110" class="w-full h-24 overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="currentColor" stop-opacity="0.32" />
                    <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <!-- خطوط راهنمای افقی -->
                <g class="stroke-border/40" stroke-width="1" stroke-dasharray="3 3">
                  <line x1="0" y1="25" x2="360" y2="25" />
                  <line x1="0" y1="55" x2="360" y2="55" />
                  <line x1="0" y1="85" x2="360" y2="85" />
                </g>
                <!-- سطح زیر نمودار -->
                <path
                  d="M 0 88 C 45 84, 65 48, 110 52 C 155 56, 175 26, 220 34 C 265 42, 295 14, 360 18 L 360 110 L 0 110 Z"
                  fill="url(#heroChartFill)"
                  class="text-primary"
                />
                <!-- خط اصلی نمودار -->
                <path
                  d="M 0 88 C 45 84, 65 48, 110 52 C 155 56, 175 26, 220 34 C 265 42, 295 14, 360 18"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  class="text-primary"
                />
                <!-- نقاط شاخص روی نمودار -->
                <circle cx="110" cy="52" r="4.5" class="fill-background stroke-primary" stroke-width="2.5" />
                <circle cx="220" cy="34" r="4.5" class="fill-background stroke-primary" stroke-width="2.5" />
                <circle cx="360" cy="18" r="5" class="fill-primary animate-pulse motion-reduce:animate-none" />
              </svg>
            </div>

            <!-- ۳ مرحله از داده تا تصمیم -->
            <div class="grid grid-cols-3 gap-2.5">
              <div class="rounded-2xl bg-background/70 dark:bg-background/40 border border-border/50 p-3 flex flex-col items-center text-center gap-1.5">
                <Database class="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span class="text-[11px] font-bold text-foreground/90">
                  {{ $t('hero.visual_step_1') }}
                </span>
              </div>
              <div class="rounded-2xl bg-primary/10 border border-primary/25 p-3 flex flex-col items-center text-center gap-1.5">
                <BrainCircuit class="h-4 w-4 text-primary" />
                <span class="text-[11px] font-bold text-primary">
                  {{ $t('hero.visual_step_2') }}
                </span>
              </div>
              <div class="rounded-2xl bg-background/70 dark:bg-background/40 border border-border/50 p-3 flex flex-col items-center text-center gap-1.5">
                <Sparkles class="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span class="text-[11px] font-bold text-foreground/90">
                  {{ $t('hero.visual_step_3') }}
                </span>
              </div>
            </div>
          </div>

          <!-- کارت شناور پایین: پردازش بلادرنگ -->
          <div
            class="hidden sm:flex absolute -bottom-2 -end-4 z-20 bg-card/85 dark:bg-card/80 backdrop-blur-xl border border-cyan-500/25 px-4 py-3 rounded-2xl shadow-xl shadow-cyan-500/10 items-center gap-3"
          >
            <div class="p-2 bg-cyan-500/15 rounded-xl text-cyan-600 dark:text-cyan-400">
              <Zap class="h-5 w-5" />
            </div>
            <div>
              <p class="text-[11px] text-muted-foreground font-semibold">
                {{ $t('hero.visual_latency_label') }}
              </p>
              <p class="font-black text-sm text-foreground">
                {{ $t('hero.visual_latency_value') }}
              </p>
            </div>
          </div>

          <!-- هاله نوری پشت گرافیک -->
          <div
            class="absolute inset-4 bg-primary/20 rounded-full blur-[90px] -z-10 pointer-events-none"
          />
        </div>
      </div>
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
