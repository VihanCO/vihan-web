// server/routes/sitemap.xml.ts
const ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/services', changefreq: 'monthly', priority: '0.9' },
  { path: '/services/ai-ml', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/web-development', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/mobile-pwa', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/data-bi', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/iot-ot', changefreq: 'monthly', priority: '0.8' },
  { path: '/services/network-security', changefreq: 'monthly', priority: '0.8' },
  { path: '/projects', changefreq: 'weekly', priority: '0.8' },
  { path: '/about-us', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact-us', changefreq: 'monthly', priority: '0.8' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
]

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const baseUrl = String(config.public.siteUrl || 'https://vihandata.ir').replace(/\/+$/, '')
  const lastmod = new Date().toISOString().split('T')[0]

  const urls = ROUTES.flatMap((route) => {
    const faHref = `${baseUrl}${route.path === '/' ? '/' : route.path}`
    const enHref = `${baseUrl}${route.path === '/' ? '/en' : `/en${route.path}`}`

    return [faHref, enHref].map(
      (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="fa-IR" href="${faHref}" />
    <xhtml:link rel="alternate" hreflang="en-US" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${faHref}" />
  </url>`
    )
  }).join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400')
  return xml
})
