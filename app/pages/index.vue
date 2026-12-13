<!-- app/pages/index.vue -->
<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import HeroSection from '~/components/home/HeroSection.vue'
import ServicesSection from '~/components/home/ServicesSection.vue'
import CapabilitiesSection from '~/components/home/CapabilitiesSection.vue'
import ScrollReveal from '~/components/common/ScrollReveal.vue'
import { usePageSeo } from '~/composables/usePageSeo'

const ProjectsSection = defineAsyncComponent(() => import('~/components/home/ProjectsSection.vue'))
const StatsSection = defineAsyncComponent(() => import('~/components/home/StatsSection.vue'))
// const TestimonialsSection = defineAsyncComponent(() => import('~/components/home/TestimonialsSection.vue'))
const CtaSection = defineAsyncComponent(() => import('~/components/home/CtaSection.vue'))

usePageSeo({
  titleKey: 'seo.home.title',
  descriptionKey: 'seo.home.description',
  path: '/',
})
</script>

<template>
  <div class="relative overflow-x-clip -mt-24 space-y-6">
    <HeroSection />
    <ScrollReveal>
      <ServicesSection />
    </ScrollReveal>
    <ScrollReveal :delay="60" class="cv-auto">
      <CapabilitiesSection />
    </ScrollReveal>
    <ScrollReveal :delay="60" class="cv-auto">
      <ProjectsSection />
    </ScrollReveal>
    <ScrollReveal :delay="60" class="cv-auto">
      <StatsSection />
    </ScrollReveal>
    <!-- <ScrollReveal :delay="60" class="cv-auto">
      <TestimonialsSection />
    </ScrollReveal> -->
    <ScrollReveal :delay="60" class="cv-auto">
      <CtaSection />
    </ScrollReveal>
  </div>
</template>
