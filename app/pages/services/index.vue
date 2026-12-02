<!-- app/pages/services/index.vue -->
<script setup lang="ts">
import { Sparkles, ArrowLeft, ShieldCheck, PhoneCall } from '@lucide/vue'
import ServicesGridSection from '~/components/services/ServicesGridSection.vue'
import ServicesWorkflowSection from '~/components/services/ServicesWorkflowSection.vue'
import { siteConfig } from '~/data/site-config'
import { usePageSeo } from '~/composables/usePageSeo'

usePageSeo({
  titleKey: 'seo.services.title',
  descriptionKey: 'seo.services.description',
  path: '/services',
})

const localePath = useLocalePath()
</script>

<template>
  <div class="py-12 md:py-20 space-y-24">
    <!-- هدر صفحه خدمات -->
    <section class="max-w-7xl mx-auto px-6 lg:px-8 text-center space-y-6">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
        <Sparkles class="h-3.5 w-3.5" />
        <span>خدمات و حوزه‌های تخصصی</span>
      </div>

      <h1 class="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight max-w-4xl mx-auto leading-tight">
        راهکارهای مهندسی نرم‌افزار و <br class="hidden sm:block" />
        <span class="text-primary">هوشمندسازی مقیاس‌پذیر</span>
      </h1>

      <p class="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        از توسعه پلتفرم‌های ابری و سازمانی تا طراحی و استقرار مدل‌های یادگیری عمیق، همراه شما برای تحول دیجیتال پایدار هستیم.
      </p>
    </section>

    <ServicesGridSection />
    <ServicesWorkflowSection />

    <!-- بنر پایانی شروع پروژه -->
    <section class="max-w-5xl mx-auto px-6 text-center space-y-6">
      <div class="p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-b from-primary/15 via-background to-background border border-primary/30 shadow-2xl space-y-6">
        <div class="p-4 rounded-full bg-primary/10 text-primary w-fit mx-auto">
          <ShieldCheck class="h-8 w-8" />
        </div>
        <h2 class="text-3xl sm:text-4xl font-black text-foreground">
          پروژه اختصاصی در ذهن دارید؟
        </h2>
        <p class="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
          با کارشناسان فنی ما تماس بگیرید یا پیام بگذارید تا پس از بررسی دقیق نیازمندی‌ها، داکیومنت فنی و برآورد زمان‌بندی را دریافت کنید.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a :href="`tel:${siteConfig.contact.rawMobile}`">
            <button
              type="button"
              class="h-13 px-8 rounded-full bg-primary text-primary-foreground font-black text-sm flex items-center gap-2.5 shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <PhoneCall class="h-4 w-4" />
              <span>تماس مستقیم فوری</span>
            </button>
          </a>

          <NuxtLink :to="localePath('/contact-us')">
            <button
              type="button"
              class="h-13 px-8 rounded-full border border-border bg-card/60 hover:bg-secondary text-foreground font-bold text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>تکمیل فرم درخواست پروژه</span>
              <ArrowLeft class="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
            </button>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
