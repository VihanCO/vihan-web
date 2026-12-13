<!-- app/pages/services/[id].vue -->
<script setup lang="ts">
import { computed } from 'vue'
import {
  Cpu,
  Globe,
  Smartphone,
  BarChart3,
  Radio,
  ShieldCheck,
  CircleCheck,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Layers,
  Briefcase,
} from '@lucide/vue'
import ProjectCard from '~/components/projects/ProjectCard.vue'
import { services } from '~/data/services'
import { projects } from '~/data/projects'
import { siteConfig } from '~/data/site-config'
import { useLocalized } from '~/composables/useLocalized'
import { getServiceColorClasses } from '~/lib/service-theme'

const route = useRoute()
const localePath = useLocalePath()
const config = useRuntimeConfig()
const { l, currentLocale } = useLocalized()

const serviceId = computed(() => String(route.params.id || ''))
const service = computed(() => services.find((item) => item.id === serviceId.value))

if (!service.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Service not found',
  })
}

const colorClasses = computed(() => getServiceColorClasses(service.value?.color || 'blue'))

const iconMap: Record<string, any> = {
  Cpu,
  Globe,
  Smartphone,
  ChartColumn: BarChart3,
  BarChart3,
  Radio,
  ShieldCheck,
}

const relatedProjects = computed(() => {
  const current = service.value
  if (!current) return []

  if (current.relatedProjectIds?.length) {
    return projects.filter((p) => current.relatedProjectIds!.includes(p.id))
  }

  if (current.relatedCategories?.length) {
    return projects.filter((p) => current.relatedCategories!.includes(p.category))
  }

  return []
})

// Dynamic SEO for the dedicated service page
const siteUrl = String(config.public.siteUrl || 'https://vihandata.ir').replace(/\/+$/, '')
const siteName = computed(() =>
  currentLocale.value === 'fa' ? siteConfig.legalName.fa : siteConfig.legalName.en
)
const pageTitle = computed(() => (service.value ? l(service.value.title) : ''))
const pageDescription = computed(() => (service.value ? l(service.value.detailedDescription) : ''))
const canonicalUrl = computed(() => `${siteUrl}${localePath(`/services/${serviceId.value}`)}`)

const serviceSchema = computed(() => {
  if (!service.value) return ''
  const isFa = currentLocale.value === 'fa'
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: pageTitle.value,
        description: pageDescription.value,
        url: canonicalUrl.value,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: 'IR',
        inLanguage: isFa ? 'fa-IR' : 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isFa ? 'صفحه اصلی' : 'Home',
            item: `${siteUrl}${localePath('/')}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isFa ? 'سرویس‌ها' : 'Services',
            item: `${siteUrl}${localePath('/services')}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: pageTitle.value,
            item: canonicalUrl.value,
          },
        ],
      },
    ],
  })
})

const pageKeywords = computed(() =>
  service.value ? service.value.features.map((f) => l(f)).join(', ') : ''
)

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: computed(() => `${pageTitle.value} | ${siteName.value}`),
  ogDescription: pageDescription,
  ogUrl: canonicalUrl,
  ogType: 'website',
  ogSiteName: siteName,
  ogLocale: computed(() => (currentLocale.value === 'fa' ? 'fa_IR' : 'en_US')),
  ogImage: `${siteUrl}/favicon/icon-512.png`,
  ogImageAlt: pageTitle,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => `${pageTitle.value} | ${siteName.value}`),
  twitterDescription: pageDescription,
  twitterImage: `${siteUrl}/favicon/icon-512.png`,
  twitterImageAlt: pageTitle,
  robots: 'index, follow',
})

useHead(() => ({
  meta: pageKeywords.value ? [{ name: 'keywords', content: pageKeywords.value }] : [],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: serviceSchema.value,
    },
  ],
}))
</script>

<template>
  <div v-if="service" class="py-12 md:py-20 space-y-20">
    <!-- بخش هدر و معرفی سرویس -->
    <section class="max-w-7xl mx-auto px-6 lg:px-8">
      <NuxtLink
        :to="localePath('/services')"
        class="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-8 group"
      >
        <ArrowRight class="h-4 w-4 rtl:rotate-0 ltr:rotate-180 group-hover:translate-x-1 rtl:group-hover:translate-x-1 ltr:group-hover:-translate-x-1 transition-transform" />
        <span>{{ $t('service_detail.back_to_services') }}</span>
      </NuxtLink>

      <div
        class="relative rounded-[2.5rem] md:rounded-[3rem] bg-gradient-to-br backdrop-blur-xl border p-8 sm:p-12 lg:p-16 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.65),0_20px_50px_-15px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_20px_50px_-15px_rgba(0,0,0,0.5)] overflow-hidden"
        :class="colorClasses.glazeCard"
      >
        <div
          class="absolute -top-24 -end-24 w-80 h-80 opacity-80 pointer-events-none"
          :class="colorClasses.glazeRadial"
        ></div>

        <div class="relative z-10 max-w-4xl space-y-6">
          <div class="flex flex-wrap items-center gap-4">
            <div
              class="w-16 h-16 rounded-2xl border flex items-center justify-center"
              :class="colorClasses.glazeIcon"
            >
              <component :is="iconMap[service.icon] || Cpu" class="h-8 w-8" />
            </div>

            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles class="h-3.5 w-3.5" />
              <span>{{ $t('service_detail.overview_badge') }}</span>
            </div>
          </div>

          <h1 class="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
            {{ l(service.title) }}
          </h1>

          <p class="text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed">
            {{ l(service.detailedDescription) }}
          </p>

          <div class="pt-2 flex flex-wrap items-center gap-4">
            <NuxtLink
              :to="localePath('/contact-us')"
              class="h-13 px-8 rounded-full bg-primary text-primary-foreground font-black text-sm inline-flex items-center gap-2.5 shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>{{ $t('service_detail.cta_button') }}</span>
              <ArrowLeft class="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- بخش قابلیت‌ها و دستاوردهای تحویلی -->
    <section class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- قابلیت‌های کلیدی -->
        <div class="p-8 sm:p-10 rounded-[2.5rem] bg-card/50 backdrop-blur-xl border border-border/60 space-y-6">
          <div class="flex items-center gap-3">
            <div class="p-3 rounded-2xl bg-primary/10 text-primary">
              <Layers class="h-6 w-6" />
            </div>
            <h2 class="text-xl sm:text-2xl font-black text-foreground">
              {{ $t('service_detail.capabilities_title') }}
            </h2>
          </div>

          <div class="flex flex-wrap gap-3">
            <span
              v-for="(feat, idx) in service.features"
              :key="idx"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary/[0.06] dark:bg-primary/[0.12] border border-primary/20 text-sm font-semibold text-foreground"
            >
              <CircleCheck class="h-4 w-4 text-primary shrink-0" />
              <span>{{ l(feat) }}</span>
            </span>
          </div>
        </div>

        <!-- خروجی‌ها و دستاوردهای پروژه -->
        <div class="p-8 sm:p-10 rounded-[2.5rem] bg-card/50 backdrop-blur-xl border border-border/60 space-y-6">
          <div class="flex items-center gap-3">
            <div class="p-3 rounded-2xl bg-primary/10 text-primary">
              <CircleCheck class="h-6 w-6" />
            </div>
            <h2 class="text-xl sm:text-2xl font-black text-foreground">
              {{ $t('service_detail.deliverables_title') }}
            </h2>
          </div>

          <ul class="space-y-3.5">
            <li
              v-for="(item, idx) in service.deliverables"
              :key="idx"
              class="flex items-start gap-3 text-sm sm:text-base text-muted-foreground font-medium leading-relaxed"
            >
              <CircleCheck class="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span>{{ l(item) }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- بخش نمونه‌کارهای مرتبط در این حوزه -->
    <section class="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Briefcase class="h-3.5 w-3.5" />
            <span>{{ $t('service_detail.projects_badge') }}</span>
          </div>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-black text-foreground tracking-tight">
            {{ $t('service_detail.projects_title') }}
          </h2>
        </div>

        <NuxtLink
          :to="localePath('/projects')"
          class="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline group shrink-0"
        >
          <span>{{ $t('service_detail.view_all_projects') }}</span>
          <ArrowLeft class="h-4 w-4 rtl:group-hover:-translate-x-1 ltr:rotate-180 ltr:group-hover:translate-x-1 transition-transform" />
        </NuxtLink>
      </div>

      <div v-if="relatedProjects.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <ProjectCard
          v-for="project in relatedProjects"
          :key="project.id"
          :project="project"
        />
      </div>

      <div
        v-else
        class="p-10 rounded-[2rem] border border-dashed border-border/70 bg-card/30 text-center text-muted-foreground text-sm"
      >
        {{ $t('service_detail.projects_empty') }}
      </div>
    </section>

    <!-- بنر پایانی دعوت به مشاوره -->
    <section class="max-w-5xl mx-auto px-6 text-center">
      <div class="p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-b from-primary/15 via-background to-background border border-primary/30 shadow-2xl space-y-5">
        <h2 class="text-2xl sm:text-3xl font-black text-foreground">
          {{ $t('service_detail.cta_title') }}
        </h2>
        <p class="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          {{ $t('service_detail.cta_description') }}
        </p>
        <div class="pt-2">
          <NuxtLink
            :to="localePath('/contact-us')"
            class="h-13 px-8 rounded-full bg-primary text-primary-foreground font-black text-sm inline-flex items-center gap-2.5 shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>{{ $t('service_detail.cta_button') }}</span>
            <ArrowLeft class="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
