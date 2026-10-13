<!-- app/components/layout/Navbar.vue -->
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Menu, X } from '@lucide/vue'
import {
  DialogRoot,
  DialogPortal,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui'
import { useMediaQuery } from '@vueuse/core'

import AppLogo from '~/components/layout/AppLogo.vue'
import ThemeToggle from '~/components/layout/ThemeToggle.vue'
import LanguageSwitch from '~/components/layout/LanguageSwitch.vue'
import { Button } from '~/components/ui/button'
import { navItems, consultationPath, languageOptions } from '~/data/navigation'
import { siteConfig } from '~/data/site-config'
import { isNavItemActive } from '~/lib/navigation'
import { useNavbarScroll } from '~/composables/useNavbarScroll'

// Composables & State
const { isScrolled, isHidden } = useNavbarScroll()
const isMobileOpen = ref(false)

// Route & Locale Resolution
let routePath = ref('/')
let routeFullPath = ref('/')
try {
  // @ts-ignore
  if (typeof useRoute === 'function') {
    // @ts-ignore
    const route = useRoute()
    if (route) {
      watch(
        () => route.path,
        (p) => {
          routePath.value = p || '/'
        },
        { immediate: true }
      )
      watch(
        () => route.fullPath,
        (fp) => {
          routeFullPath.value = fp || '/'
        },
        { immediate: true }
      )
    }
  }
} catch {
  // Fallback for testing environments
}

let localeRef = ref('fa')
let setLocaleFn: (code: any) => any = (code: string) => {
  localeRef.value = code
}
try {
  // @ts-ignore
  if (typeof useI18n === 'function') {
    // @ts-ignore
    const i18n = useI18n()
    if (i18n?.locale) {
      localeRef = i18n.locale
    }
    if (i18n?.setLocale) {
      setLocaleFn = i18n.setLocale
    }
  }
} catch {
  // Fallback for testing environments
}

let resolveLocalePath = (path: string) => path
try {
  // @ts-ignore
  if (typeof useLocalePath === 'function') {
    // @ts-ignore
    resolveLocalePath = useLocalePath()
  }
} catch {
  // Fallback for testing environments
}

// Active link calculation
const isActive = (item: (typeof navItems)[number]) => {
  const target = resolveLocalePath(item.to)
  return isNavItemActive({
    currentPath: routePath.value,
    targetPath: target,
    isHome: item.id === 'home',
  })
}

// Close mobile menu on route or locale change
watch(routeFullPath, () => {
  isMobileOpen.value = false
})

watch(localeRef, () => {
  isMobileOpen.value = false
})

// Close mobile menu when viewport grows to desktop
const isDesktop = useMediaQuery('(min-width: 1024px)')
watch(isDesktop, (val) => {
  if (val) {
    isMobileOpen.value = false
  }
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 pointer-events-none transition-[padding,transform] duration-300 motion-reduce:transition-none"
    :class="[
      isScrolled ? 'pt-2 md:pt-3' : 'pt-3 md:pt-5',
      isHidden && !isMobileOpen ? 'max-lg:-translate-y-full' : 'translate-y-0',
      'focus-within:translate-y-0',
    ]"
  >
    <!-- Skip to main content link for keyboard and screen reader accessibility -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:start-4 focus:z-60 focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring pointer-events-auto text-xs font-bold transition-all"
    >
      {{ $t('nav.skip_to_content') }}
    </a>

    <!-- کپسول شیشه‌ای نوبار اصلی -->
    <div
      class="pointer-events-auto max-w-7xl mx-auto rounded-full flex items-center justify-between px-4 sm:px-6 py-2.5 border transition-[background-color,border-color,box-shadow] duration-300"
      :class="[
        isScrolled
          ? 'border-border/70 dark:border-white/10 bg-background/80 backdrop-blur-xl shadow-lg shadow-primary/10 dark:shadow-primary/20'
          : 'border-border/30 bg-background/40 backdrop-blur-md',
      ]"
    >
      <!-- ۱. سلول لوگو (شروع در دو حالت RTL/LTR) -->
      <div class="flex-1 flex items-center justify-start">
        <AppLogo />
      </div>

      <!-- ۲. سلول منوی اصلی دسکتاپ (دقیقاً وسط) -->
      <div class="hidden lg:flex items-center justify-center shrink-0">
        <nav :aria-label="$t('nav.main_menu')">
          <ul class="flex items-center gap-1 xl:gap-2">
            <li v-for="item in navItems" :key="item.id">
              <NuxtLink
                :to="resolveLocalePath(item.to)"
                :aria-current="isActive(item) ? 'page' : undefined"
                :class="[
                  'h-10 px-3.5 xl:px-4 rounded-full flex items-center text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive(item)
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground font-medium',
                ]"
              >
                {{ $t(item.labelKey) }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <!-- ۳. سلول کنترل‌ها و عملیات (پایان در دو حالت RTL/LTR) -->
      <div class="flex-1 flex items-center justify-end gap-2 sm:gap-3">
        <!-- ابزارهای دسکتاپ -->
        <div class="hidden lg:flex items-center gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <Button
            as-child
            class="rounded-full h-10 px-5 font-semibold shadow-lg shadow-primary/25 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring"
          >
            <NuxtLink :to="resolveLocalePath(consultationPath)">
              {{ $t('nav.consultation') }}
            </NuxtLink>
          </Button>
        </div>

        <!-- دکمه همبرگری موبایل -->
        <button
          type="button"
          class="lg:hidden h-11 w-11 rounded-full bg-primary/10 text-primary hover:bg-primary/20 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          :aria-label="$t('nav.open_menu')"
          @click="isMobileOpen = true"
        >
          <Menu class="h-5 w-5" />
        </button>
      </div>
    </div>

    <!-- منوی دیالوگ موبایل (Reka UI Dialog) -->
    <DialogRoot v-model:open="isMobileOpen">
      <DialogPortal>
        <DialogContent
          class="fixed inset-0 z-50 h-dvh bg-background/95 backdrop-blur-2xl flex flex-col justify-between p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] animate-in fade-in duration-200 motion-reduce:animate-none overflow-y-auto"
        >
          <DialogTitle class="sr-only">
            {{ $t('nav.menu_title') }}
          </DialogTitle>
          <DialogDescription class="sr-only">
            {{ $t('nav.menu_description') }}
          </DialogDescription>

          <!-- ردیف بالای منوی موبایل: لوگو و دکمه بستن -->
          <div class="flex items-center justify-between">
            <AppLogo @click="isMobileOpen = false" />
            <DialogClose as-child>
              <button
                type="button"
                class="h-11 w-11 rounded-full border border-border/60 bg-secondary/50 flex items-center justify-center text-foreground hover:bg-accent cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                :aria-label="$t('nav.close_menu')"
              >
                <X class="h-5 w-5" />
              </button>
            </DialogClose>
          </div>

          <!-- لیست لینک‌های منوی موبایل -->
          <nav :aria-label="$t('nav.menu_title')" class="my-auto py-6">
            <ul class="flex flex-col">
              <li
                v-for="(item, idx) in navItems"
                :key="item.id"
                class="animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none"
                :style="{ animationDelay: `${idx * 45}ms` }"
              >
                <NuxtLink
                  :to="resolveLocalePath(item.to)"
                  :aria-current="isActive(item) ? 'page' : undefined"
                  :class="[
                    'text-2xl font-semibold py-4 flex items-center justify-between border-b border-border/50 transition-colors ps-3 border-s-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm',
                    isActive(item)
                      ? 'border-s-primary text-primary font-bold'
                      : 'border-s-transparent text-muted-foreground hover:text-foreground',
                  ]"
                  @click="isMobileOpen = false"
                >
                  <span>{{ $t(item.labelKey) }}</span>
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <!-- بخش فوتر منوی موبایل (کنترل تم، زبان، دکمه CTA و تماس) -->
          <div class="space-y-4 pt-6">
            <!-- سوئیچ زبان سگمنتد -->
            <div
              role="group"
              :aria-label="$t('nav.language')"
              class="grid grid-cols-2 p-1 rounded-2xl bg-secondary/50 border border-border/40"
            >
              <button
                v-for="opt in languageOptions"
                :key="opt.code"
                type="button"
                :aria-pressed="localeRef === opt.code"
                :lang="opt.code"
                :class="[
                  'h-10 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center justify-center',
                  localeRef === opt.code
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                ]"
                @click="setLocaleFn(opt.code)"
              >
                {{ opt.label }}
              </button>
            </div>

            <!-- تغییر تم تمام عرض ۴۴ پیکسلی -->
            <ThemeToggle class="w-full h-11 justify-center rounded-2xl border border-border/50 bg-secondary/30" />

            <!-- دکمه مشاوره رایگان تمام عرض -->
            <Button
              as-child
              class="w-full h-13 rounded-2xl font-bold text-base shadow-xl shadow-primary/25 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring"
            >
              <NuxtLink :to="resolveLocalePath(consultationPath)" @click="isMobileOpen = false">
                {{ $t('nav.consultation') }}
              </NuxtLink>
            </Button>

            <!-- لینک تماس تلفنی بدون نقض تگ a در button -->
            <div class="text-center pt-1">
              <a
                :href="`tel:${siteConfig.contact.rawMobile}`"
                class="inline-block text-xs font-medium text-muted-foreground hover:text-foreground transition-colors p-1"
              >
                <bdi dir="ltr">{{
                  localeRef === 'fa' ? siteConfig.contact.mobile : siteConfig.contact.rawMobile
                }}</bdi>
              </a>
            </div>
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  </header>
</template>
