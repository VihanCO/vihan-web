<!-- app/components/layout/NavbarMobileMenu.vue -->
<script setup lang="ts">
import { X } from '@lucide/vue'
import {
  DialogRoot,
  DialogPortal,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui'
import AppLogo from '~/components/layout/AppLogo.vue'
import ThemeToggle from '~/components/layout/ThemeToggle.vue'
import { Button } from '~/components/ui/button'
import { navItems, consultationPath, languageOptions } from '~/data/navigation'
import { siteConfig } from '~/data/site-config'

interface Props {
  open: boolean
  locale: string
  isActive: (item: (typeof navItems)[number]) => boolean
  resolveLocalePath: (path: string) => string
  setLocale: (code: any) => any
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const close = () => emit('update:open', false)
</script>

<template>
  <DialogRoot :open="props.open" @update:open="emit('update:open', $event)">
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
          <AppLogo @click="close" />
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
                :to="props.resolveLocalePath(item.to)"
                :aria-current="props.isActive(item) ? 'page' : undefined"
                :class="[
                  'text-2xl font-semibold py-4 flex items-center justify-between border-b border-border/50 transition-colors ps-3 border-s-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm',
                  props.isActive(item)
                    ? 'border-s-primary text-primary font-bold'
                    : 'border-s-transparent text-muted-foreground hover:text-foreground',
                ]"
                @click="close"
              >
                <span>{{ $t(item.labelKey) }}</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- بخش فوتر منوی موبایل -->
        <div class="space-y-4 pt-6">
          <div
            role="group"
            :aria-label="$t('nav.language')"
            class="grid grid-cols-2 p-1 rounded-2xl bg-secondary/50 border border-border/40"
          >
            <button
              v-for="opt in languageOptions"
              :key="opt.code"
              type="button"
              :aria-pressed="props.locale === opt.code"
              :lang="opt.code"
              :class="[
                'h-10 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center justify-center',
                props.locale === opt.code
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              ]"
              @click="props.setLocale(opt.code)"
            >
              {{ opt.label }}
            </button>
          </div>

          <ThemeToggle class="w-full h-11 justify-center rounded-2xl border border-border/50 bg-secondary/30" />

          <Button
            as-child
            class="w-full h-13 rounded-2xl font-bold text-base shadow-xl shadow-primary/25 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring"
          >
            <NuxtLink :to="props.resolveLocalePath(consultationPath)" @click="close">
              {{ $t('nav.consultation') }}
            </NuxtLink>
          </Button>

          <div class="text-center pt-1">
            <a
              :href="`tel:${siteConfig.contact.rawMobile}`"
              class="inline-block text-xs font-medium text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <bdi dir="ltr">{{
                props.locale === 'fa' ? siteConfig.contact.mobile : siteConfig.contact.rawMobile
              }}</bdi>
            </a>
          </div>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
