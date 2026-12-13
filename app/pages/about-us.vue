<!-- app/pages/about-us.vue -->
<script setup lang="ts">
import { Target, CheckCircle2, Sparkles, ArrowLeft } from '@lucide/vue'
import AboutValuesSection from '~/components/about/AboutValuesSection.vue'
import AboutTeamSection from '~/components/about/AboutTeamSection.vue'
import { siteConfig } from '~/data/site-config'
import { usePageSeo } from '~/composables/usePageSeo'

usePageSeo({
  titleKey: 'seo.about.title',
  descriptionKey: 'seo.about.description',
  path: '/about-us',
})

const { locale } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div class="py-12 md:py-20 space-y-24 w-full overflow-hidden">
    <!-- بخش معرفی و داستان شرکت -->
    <section class="max-w-7xl mx-auto px-6 lg:px-8 w-full">
      <div class="flex flex-col lg:flex-row gap-12 items-center w-full">
        <div class="w-full lg:w-7/12 space-y-6 text-start">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles class="h-3.5 w-3.5" />
            <span>{{ $t('about_page.badge') }}</span>
          </div>

          <h1 class="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
            {{ $t('about_page.title_start') }}
            <span class="text-primary">{{ locale === 'fa' ? siteConfig.legalName.fa : siteConfig.legalName.en }}</span>
            {{ $t('about_page.title_end') }}
          </h1>

          <p class="text-muted-foreground text-base sm:text-lg leading-relaxed">
            {{ $t('about_page.description') }}
          </p>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-border/50">
            <div>
              <span class="text-3xl md:text-4xl font-black text-foreground tabular-nums">
                {{ locale === 'fa' ? siteConfig.stats.specialists.fa : siteConfig.stats.specialists.en }}
              </span>
              <p class="text-xs md:text-sm text-muted-foreground font-semibold mt-1">{{ $t('about_page.stat_specialists') }}</p>
            </div>
            <div>
              <span class="text-3xl md:text-4xl font-black text-primary tabular-nums">
                {{ locale === 'fa' ? siteConfig.stats.projects.fa : siteConfig.stats.projects.en }}
              </span>
              <p class="text-xs md:text-sm text-muted-foreground font-semibold mt-1">{{ $t('about_page.stat_projects') }}</p>
            </div>
            <div>
              <span class="text-3xl md:text-4xl font-black text-foreground tabular-nums">
                {{ locale === 'fa' ? siteConfig.stats.technologies.fa : siteConfig.stats.technologies.en }}
              </span>
              <p class="text-xs md:text-sm text-muted-foreground font-semibold mt-1">{{ $t('about_page.stat_technologies') }}</p>
            </div>
          </div>
        </div>

        <div class="w-full lg:w-5/12">
          <div class="relative rounded-[3rem] p-8 md:p-10 border border-primary/30 bg-gradient-to-br from-primary/15 via-card/70 to-card/90 backdrop-blur-2xl shadow-2xl overflow-hidden space-y-6 text-start">
            <div class="p-4 rounded-2xl bg-primary text-primary-foreground w-fit shadow-lg shadow-primary/25">
              <Target class="h-8 w-8" />
            </div>

            <h3 class="text-2xl font-black text-foreground">
              {{ $t('about_page.mission_title') }}
            </h3>

            <p class="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {{ $t('about_page.mission_quote') }}
            </p>

            <ul class="space-y-3 pt-2 text-sm font-semibold text-foreground/90">
              <li class="flex items-center gap-2.5">
                <CheckCircle2 class="h-4 w-4 text-primary shrink-0" />
                <span>{{ $t('about_page.mission_point_1') }}</span>
              </li>
              <li class="flex items-center gap-2.5">
                <CheckCircle2 class="h-4 w-4 text-primary shrink-0" />
                <span>{{ $t('about_page.mission_point_2') }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <AboutValuesSection />
    <AboutTeamSection />

    <!-- اکشن پایانی دعوت به همکاری -->
    <section class="max-w-5xl mx-auto px-6 text-center">
      <div class="p-10 rounded-[2.5rem] bg-secondary/30 border border-border/60 backdrop-blur-xl space-y-6">
        <h2 class="text-2xl sm:text-3xl font-black text-foreground">
          {{ $t('about_page.cta_title') }}
        </h2>
        <p class="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
          {{ $t('about_page.cta_description') }}
        </p>
        <NuxtLink
          :to="localePath('/contact-us')"
          class="h-13 px-8 rounded-full bg-primary text-primary-foreground font-black text-sm inline-flex items-center gap-2.5 shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>{{ $t('about_page.cta_button') }}</span>
          <ArrowLeft class="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
