<!-- app/components/layout/Navbar.vue -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { Menu } from '@lucide/vue'
import { useMediaQuery } from '@vueuse/core'

import AppLogo from '~/components/layout/AppLogo.vue'
import ThemeToggle from '~/components/layout/ThemeToggle.vue'
import LanguageSwitch from '~/components/layout/LanguageSwitch.vue'
import NavbarMobileMenu from '~/components/layout/NavbarMobileMenu.vue'
import { Button } from '~/components/ui/button'
import { navItems, consultationPath } from '~/data/navigation'
import { isNavItemActive } from '~/lib/navigation'
import { useNavbarScroll } from '~/composables/useNavbarScroll'
import { useSafeLocalePath } from '~/composables/useSafeLocalePath'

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

const resolveLocalePath = useSafeLocalePath()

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
                  'h-10 px-3.5 xl:px-4 rounded-full flex items-center text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive(item)
                    ? 'bg-primary/10 text-primary font-medium'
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
            class="rounded-full h-10 px-5 font-semibold whitespace-nowrap shadow-lg shadow-primary/25 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring"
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

    <!-- منوی دیالوگ موبایل -->
    <NavbarMobileMenu
      v-model:open="isMobileOpen"
      :locale="localeRef"
      :is-active="isActive"
      :resolve-locale-path="resolveLocalePath"
      :set-locale="setLocaleFn"
    />
  </header>
</template>
