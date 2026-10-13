<!-- app/components/home/HeroSection.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { Button } from '~/components/ui/button'
import HeroWorkStack from '~/components/home/HeroWorkStack.vue'
import { projects } from '~/data/projects'
import { consultationPath } from '~/data/navigation'
import { pickShowcaseProjects } from '~/lib/projects'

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

const showcaseProjects = computed(() => pickShowcaseProjects(projects))
</script>

<template>
  <section
    aria-labelledby="hero-title"
    class="relative isolate overflow-hidden min-h-svh flex items-center pt-28 lg:pt-36 pb-16 lg:pb-24"
  >
    <!-- پس‌زمینه: تک هاله نوری ملایم در پشت ستون المان‌های بصری -->
    <div
      class="pointer-events-none absolute -end-24 top-1/2 -translate-y-1/2 h-[32rem] w-[32rem] rounded-full bg-primary/15 blur-[120px] -z-10"
      aria-hidden="true"
    />

    <div
      class="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-8"
    >
      <!-- ستون متن و اکشن‌ها (در تمام سایزها در DOM اول است) -->
      <div
        class="flex flex-col text-start lg:w-1/2 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both motion-reduce:animate-none"
      >
        <h1
          id="hero-title"
          class="text-balance text-5xl sm:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] rtl:leading-[1.35] ltr:tracking-tight"
        >
          {{ $t('hero.title') }}
        </h1>

        <p
          class="text-pretty max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed mt-6"
        >
          {{ $t('hero.description') }}
        </p>

        <div
          class="flex flex-col sm:flex-row items-center gap-4 mt-8 sm:mt-10 w-full sm:w-auto"
        >
          <Button
            as-child
            size="lg"
            class="h-12 md:h-14 px-8 rounded-full text-base font-semibold shadow-lg shadow-primary/25 w-full sm:w-auto"
          >
            <NuxtLink :to="resolveLocalePath(consultationPath)">
              {{ $t('hero.cta_primary') }}
            </NuxtLink>
          </Button>

          <Button
            as-child
            variant="outline"
            size="lg"
            class="h-12 md:h-14 px-8 rounded-full text-base font-semibold w-full sm:w-auto"
          >
            <NuxtLink :to="resolveLocalePath('/projects')">
              {{ $t('hero.cta_secondary') }}
            </NuxtLink>
          </Button>
        </div>
      </div>

      <!-- ستون نمایش کارت‌های پروژه (مخفی در موبایل و تبلت، نمایش در lg به بعد) -->
      <HeroWorkStack
        :projects="showcaseProjects"
        class="hidden lg:flex lg:w-5/12"
      />
    </div>
  </section>
</template>
