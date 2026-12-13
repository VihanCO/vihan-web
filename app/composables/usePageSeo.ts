// app/composables/usePageSeo.ts
import { computed } from 'vue'
import { siteConfig } from '~/data/site-config'

interface PageSeoOptions {
  titleKey: string
  descriptionKey: string
  keywordsKey?: string
  path: string
}

/**
 * Sets localized title, meta description, keywords, OpenGraph, and Twitter tags for a page.
 */
export function usePageSeo(options: PageSeoOptions) {
  const { t, te, locale } = useI18n()
  const localePath = useLocalePath()
  const config = useRuntimeConfig()

  const siteUrl = String(config.public.siteUrl || 'https://vihandata.ir').replace(/\/+$/, '')

  const title = computed(() => t(options.titleKey))
  const description = computed(() => t(options.descriptionKey))
  const derivedKeywordsKey = options.keywordsKey || options.titleKey.replace(/\.title$/, '.keywords')
  const keywords = computed(() => (te(derivedKeywordsKey) ? t(derivedKeywordsKey) : undefined))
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
    ogImageAlt: fullTitle,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: ogImage,
    twitterImageAlt: fullTitle,
    robots: 'index, follow',
  })

  useHead(() => ({
    meta: keywords.value ? [{ name: 'keywords', content: keywords.value }] : [],
  }))
}
