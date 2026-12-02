<!-- app/components/home/HeroConsoleVisual.vue -->
<script setup lang="ts">
import {
  Sparkles,
  Cpu,
  Database,
  BrainCircuit,
  Zap,
  Activity,
} from '@lucide/vue'
</script>

<template>
  <div class="flex-1 relative w-full flex items-center justify-center lg:justify-end">
    <div class="relative w-full max-w-md lg:max-w-[30rem] py-6">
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
            <g class="stroke-border/40" stroke-width="1" stroke-dasharray="3 3">
              <line x1="0" y1="25" x2="360" y2="25" />
              <line x1="0" y1="55" x2="360" y2="55" />
              <line x1="0" y1="85" x2="360" y2="85" />
            </g>
            <path
              d="M 0 88 C 45 84, 65 48, 110 52 C 155 56, 175 26, 220 34 C 265 42, 295 14, 360 18 L 360 110 L 0 110 Z"
              fill="url(#heroChartFill)"
              class="text-primary"
            />
            <path
              d="M 0 88 C 45 84, 65 48, 110 52 C 155 56, 175 26, 220 34 C 265 42, 295 14, 360 18"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              class="text-primary"
            />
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
        class="absolute -inset-6 bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_22%,transparent)_0%,transparent_70%)] -z-10 pointer-events-none"
      />
    </div>
  </div>
</template>
