<!-- app/layouts/default.vue -->
<script setup lang="ts">
import Navbar from '~/components/layout/Navbar.vue'
import Footer from '~/components/layout/Footer.vue'
import { siteConfig } from '~/data/site-config'

const { locale } = useI18n()
const config = useRuntimeConfig()
const siteUrl = String(config.public.siteUrl || 'https://vihandata.ir').replace(/\/+$/, '')

const i18nHead = useLocaleHead({
  dir: true,
  lang: true,
  seo: true,
})

const jsonLd = computed(() => {
  const isFa = locale.value === 'fa'
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: isFa ? siteConfig.legalName.fa : siteConfig.legalName.en,
        alternateName: isFa ? siteConfig.name.fa : siteConfig.name.en,
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/favicon/icon-512.png`,
          width: 512,
          height: 512,
        },
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.rawMobile,
        address: {
          '@type': 'PostalAddress',
          streetAddress: isFa ? siteConfig.contact.address.fa : siteConfig.contact.address.en,
          addressLocality: isFa ? 'کرمانشاه' : 'Kermanshah',
          addressCountry: 'IR',
        },
        sameAs: [
          siteConfig.socials.github,
          siteConfig.socials.linkedin,
          siteConfig.socials.twitter,
          siteConfig.socials.instagram,
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: isFa ? siteConfig.legalName.fa : siteConfig.legalName.en,
        description: isFa ? siteConfig.slogan.fa : siteConfig.slogan.en,
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: isFa ? 'fa-IR' : 'en-US',
      },
    ],
  })
})

useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang ?? locale.value,
    dir: i18nHead.value.htmlAttrs?.dir ?? (locale.value === 'fa' ? 'rtl' : 'ltr'),
  },
  titleTemplate: (titleChunk) => {
    const siteName = locale.value === 'fa' ? siteConfig.legalName.fa : siteConfig.legalName.en
    return titleChunk ? `${titleChunk} | ${siteName}` : siteName
  },
  meta: [
    { name: 'theme-color', content: '#00b8c4' },
    ...(i18nHead.value.meta ?? []),
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon/favicon.svg' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon/favicon-32.png' },
    { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon/favicon-48.png' },
    { rel: 'manifest', href: '/favicon/site.webmanifest' },
    ...(i18nHead.value.link ?? []),
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: jsonLd.value,
    },
  ],
}))
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200 selection:bg-primary selection:text-primary-foreground">
    <NuxtLoadingIndicator color="repeating-linear-gradient(to right, #3b82f6 0%, #8b5cf6 100%)" />
    <Navbar />
    <main id="main-content" class="grow pt-24">
      <slot />
    </main>
    <Footer />
  </div>
</template>
