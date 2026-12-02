// app/composables/usePageSeo.ts
import { computed } from 'vue'
import { siteConfig } from '~/data/site-config'

interface PageSeoOptions {
  titleKey: string
  descriptionKey: string
  path: string
}

/**
 * Sets localized title, meta description, OpenGraph, Twitter, and canonical URL for a page.
 */
export function usePageSeo(options: PageSeoOptions) {
  const { t, locale } = useI18n()
  const localePath = useLocalePath()
  const config = useRuntimeConfig()

  const siteUrl = String(config.public.siteUrl || 'https://vihan.tech').replace(/\/+$/, '')

  const title = computed(() => t(options.titleKey))
  const description = computed(() => t(options.descriptionKey))
  const siteName = computed(() =>
    locale.value === 'fa' ? siteConfig.legalName.fa : siteConfig.legalName.en
  )
  const fullTitle = computed(() => `${title.value} | ${siteName.value}`)
  const canonicalUrl = computed(() => {
    const localized = localePath(options.path)
    return `${siteUrl}${localized === '/' ? '/' : localized}`
  })
  const ogImage = `${siteUrl}/favicon/icon-512.png`

  useSeoMeta({
    title,
    description,
    ogTitle: fullTitle,
    ogDescription: description,
    ogUrl: canonicalUrl,
    ogType: 'website',
    ogSiteName: siteName,
    ogLocale: computed(() => (locale.value === 'fa' ? 'fa_IR' : 'en_US')),
    ogImage,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: ogImage,
    robots: 'index, follow',
  })

  useHead({
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl,
      },
    ],
  })
}
