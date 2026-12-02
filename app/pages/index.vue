<!-- app/pages/index.vue -->
<script setup lang="ts">
import HeroSection from '~/components/home/HeroSection.vue'
import ServicesSection from '~/components/home/ServicesSection.vue'
import CapabilitiesSection from '~/components/home/CapabilitiesSection.vue'
import ProjectsSection from '~/components/home/ProjectsSection.vue'
import StatsSection from '~/components/home/StatsSection.vue'
import TestimonialsSection from '~/components/home/TestimonialsSection.vue'
import CtaSection from '~/components/home/CtaSection.vue'
import ScrollReveal from '~/components/common/ScrollReveal.vue'
import { usePageSeo } from '~/composables/usePageSeo'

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
    <ScrollReveal :delay="60">
      <CapabilitiesSection />
    </ScrollReveal>
    <ScrollReveal :delay="60">
      <ProjectsSection />
    </ScrollReveal>
    <ScrollReveal :delay="60">
      <StatsSection />
    </ScrollReveal>
    <ScrollReveal :delay="60">
      <TestimonialsSection />
    </ScrollReveal>
    <ScrollReveal :delay="60">
      <CtaSection />
    </ScrollReveal>
  </div>
</template>
