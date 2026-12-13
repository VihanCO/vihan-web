<!-- app/pages/privacy.vue -->
<script setup lang="ts">
import { ShieldCheck, ArrowLeft } from '@lucide/vue'
import { siteConfig } from '~/data/site-config'
import { usePageSeo } from '~/composables/usePageSeo'

usePageSeo({
  titleKey: 'seo.privacy.title',
  descriptionKey: 'seo.privacy.description',
  path: '/privacy',
})

const localePath = useLocalePath()

const sections = [
  { titleKey: 'legal.privacy.s1_title', bodyKey: 'legal.privacy.s1_body' },
  { titleKey: 'legal.privacy.s2_title', bodyKey: 'legal.privacy.s2_body' },
  { titleKey: 'legal.privacy.s3_title', bodyKey: 'legal.privacy.s3_body' },
  { titleKey: 'legal.privacy.s4_title', bodyKey: 'legal.privacy.s4_body' },
]
</script>

<template>
  <div class="py-12 md:py-20 max-w-4xl mx-auto px-6 lg:px-8 space-y-12">
    <header class="space-y-4 border-b border-border/50 pb-8">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
        <ShieldCheck class="h-3.5 w-3.5" />
        <span>{{ $t('legal.privacy.badge') }}</span>
      </div>

      <h1 class="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
        {{ $t('legal.privacy.title') }}
      </h1>

      <p class="text-muted-foreground text-base sm:text-lg leading-relaxed">
        {{ $t('legal.privacy.intro') }}
      </p>

      <p class="text-xs font-semibold text-muted-foreground/80">
        {{ $t('legal.updated') }}
      </p>
    </header>

    <div class="space-y-6">
      <section
        v-for="item in sections"
        :key="item.titleKey"
        class="p-6 sm:p-8 rounded-3xl bg-card/50 backdrop-blur-md border border-border/60 space-y-3"
      >
        <h2 class="text-lg sm:text-xl font-black text-foreground">
          {{ $t(item.titleKey) }}
        </h2>
        <p class="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {{ $t(item.bodyKey, { email: siteConfig.contact.email, phone: siteConfig.contact.phone }) }}
        </p>
      </section>
    </div>

    <div class="pt-4">
      <NuxtLink
        :to="localePath('/contact-us')"
        class="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline group"
      >
        <span>{{ $t('nav.contact') }}</span>
        <ArrowLeft class="h-4 w-4 rtl:group-hover:-translate-x-1 ltr:rotate-180 ltr:group-hover:translate-x-1 transition-transform" />
      </NuxtLink>
    </div>
  </div>
</template>
