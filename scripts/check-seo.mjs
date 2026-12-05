import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const distDir = path.resolve('dist')
const expectedRoutes = [
  '/', '/en/',
  '/getting-started/', '/features/', '/commands/', '/shortcuts/', '/architecture/', '/faq/',
  '/en/getting-started/', '/en/features/', '/en/commands/', '/en/shortcuts/', '/en/architecture/', '/en/faq/',
  '/pets/', '/en/pets/',
]
const petRoutes = new Set(['/pets/', '/en/pets/'])
const petSets = ['deepy-whale', 'deepy-terminal', 'whale-girl-emoji']
const DEFAULT_SITE_URL = 'https://tui.chimneys.ai/'
const siteUrl = new URL(process.env.SITE_URL?.trim() || DEFAULT_SITE_URL)
siteUrl.hash = ''
siteUrl.search = ''
if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/'

const failures = []
const titles = new Map()

function routeFile(route) {
  return route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, route.slice(1), 'index.html')
}

function routeUrl(route) {
  return new URL(route.replace(/^\//, ''), siteUrl).toString()
}

function record(condition, message) {
  if (!condition) failures.push(message)
}

function metaValue(html, attribute, key) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return html.match(new RegExp(`<meta\\s+${attribute}="${escapedKey}"\\s+content="([^"]*)"`, 'i'))?.[1]
}

function canonicalValue(html) {
  return html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]
}

function jsonLdValue(html) {
  const source = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
  if (!source) return undefined
  try {
    return JSON.parse(source)
  } catch {
    return null
  }
}

function graphTypes(data) {
  if (!data || !Array.isArray(data['@graph'])) return new Set()
  const types = data['@graph'].flatMap((node) => Array.isArray(node['@type']) ? node['@type'] : [node['@type']])
  return new Set(types.filter(Boolean))
}

for (const route of expectedRoutes) {
  const file = routeFile(route)
  let html
  try {
    html = await readFile(file, 'utf8')
  } catch {
    failures.push(`${route}: missing prerendered HTML`)
    continue
  }

  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  const description = metaValue(html, 'name', 'description')
  const h1Count = (html.match(/<h1\b/g) ?? []).length
  const jsonLd = jsonLdValue(html)
  const types = graphTypes(jsonLd)
  const isEnglish = route.startsWith('/en/')
  const isPets = petRoutes.has(route)
  const isGuide = !['/', '/en/'].includes(route) && !isPets

  record(Boolean(title && title.length >= 15 && title.length <= 75), `${route}: invalid title`)
  const minimumDescriptionLength = isEnglish ? 50 : 25
  record(Boolean(description && description.length >= minimumDescriptionLength && description.length <= 180), `${route}: invalid description`)
  record(h1Count === 1, `${route}: expected exactly one h1, found ${h1Count}`)
  record(html.includes(`<html lang="${isEnglish ? 'en' : 'zh-CN'}" data-route="${route}">`), `${route}: lang or route marker mismatch`)
  record(/<div id="root"><.+<\/div>/.test(html), `${route}: root was not prerendered`)
  record(!/(?:fonts\.googleapis\.com|fonts\.loli\.net)/.test(html), `${route}: third-party font stylesheet remains`)
  record(canonicalValue(html) === routeUrl(route), `${route}: canonical mismatch`)
  record((html.match(/rel="alternate" hreflang=/g) ?? []).length === 3, `${route}: hreflang set incomplete`)
  record(metaValue(html, 'property', 'og:url') === routeUrl(route), `${route}: og:url mismatch`)
  record(metaValue(html, 'property', 'og:type') === (isGuide ? 'article' : 'website'), `${route}: og:type mismatch`)
  record(Boolean(jsonLd), `${route}: JSON-LD missing or invalid`)

  if (jsonLd) {
    if (route === '/') {
      record(types.has('WebSite'), '/: WebSite structured data missing')
      const website = jsonLd['@graph'].find((node) => node['@type'] === 'WebSite')
      const aliases = Array.isArray(website?.alternateName) ? website.alternateName.map((item) => item.toLowerCase()) : []
      record(['dshtui', 'dsh-tui', 'dsh tui'].every((alias) => aliases.includes(alias)), '/: WebSite alternateName is incomplete')
    }
    if (isPets) {
      record(types.has('CollectionPage'), `${route}: CollectionPage structured data missing`)
      record(types.has('BreadcrumbList'), `${route}: BreadcrumbList structured data missing`)
      record(types.has('ItemList'), `${route}: ItemList structured data missing`)
      record(html.includes('aria-label="Breadcrumb"') || html.includes('aria-label="面包屑导航"'), `${route}: visible breadcrumb missing`)
    } else if (!isGuide) {
      record(types.has('SoftwareApplication'), `${route}: SoftwareApplication structured data missing`)
      record(types.has('SoftwareSourceCode'), `${route}: SoftwareSourceCode structured data missing`)
    } else {
      record(types.has('WebPage'), `${route}: WebPage structured data missing`)
      record(types.has('TechArticle'), `${route}: TechArticle structured data missing`)
      record(types.has('BreadcrumbList'), `${route}: BreadcrumbList structured data missing`)
      record(html.includes('aria-label="Breadcrumb"') || html.includes('aria-label="面包屑导航"'), `${route}: visible breadcrumb missing`)
      if (route.endsWith('/faq/')) record(types.has('FAQPage'), `${route}: FAQPage structured data missing`)
    }
  }

  if (title) {
    const previous = titles.get(title)
    record(!previous, `${route}: duplicate title also used by ${previous}`)
    titles.set(title, route)
  }
}

const rootHtml = await readFile(routeFile('/'), 'utf8')
record(rootHtml.includes('项目名写作 dsh-TUI'), '/: visible brand-name explanation missing')
record(rootHtml.includes('DSHTUI、dsh-tui、DSH TUI'), '/: alias FAQ missing')
for (const term of ['DSHTUI', 'dsh-tui', 'DeepSeek Harness', 'DSH']) {
  record(rootHtml.includes(term), `/: visible or semantic coverage missing for ${term}`)
}

const localAssetRefs = [...rootHtml.matchAll(/(?:src|href)="(\.\/(?:assets|fonts|shots)\/[^" ]+)/g)].map((match) => match[1])
for (const reference of localAssetRefs) {
  try {
    await access(path.resolve(distDir, reference))
  } catch {
    failures.push(`missing asset: ${reference}`)
  }
}

// 桌宠：三套原始页面和它们引用的素材都要在产物里（预览页的精灵表由 prerender 校验）
for (const slug of petSets) {
  const pageFile = path.join(distDir, 'pets', slug, 'index.html')
  let petHtml = ''
  try {
    petHtml = await readFile(pageFile, 'utf8')
  } catch {
    failures.push(`/pets/${slug}/: missing page`)
    continue
  }
  record(!petHtml.includes(';base64,'), `/pets/${slug}/: inline base64 payloads should live in assets/`)
  const refs = new Set([...petHtml.matchAll(/assets\/[\w./-]+\.(?:gif|png|zip)/g)].map((match) => match[0]))
  record(refs.size > 0, `/pets/${slug}/: no asset references found`)
  for (const reference of refs) {
    try {
      await access(path.join(distDir, 'pets', slug, reference))
    } catch {
      failures.push(`/pets/${slug}/: missing ${reference}`)
    }
  }
}

const pictureCount = (rootHtml.match(/<picture>/g) ?? []).length
record(pictureCount >= 3, `expected responsive pictures, found ${pictureCount}`)
record(rootHtml.includes('image/avif') && rootHtml.includes('image/webp'), 'modern image sources missing')

const notFound = await readFile(path.join(distDir, '404.html'), 'utf8')
record(notFound.includes('noindex, nofollow'), '404 page must be noindex')
record(!canonicalValue(notFound), '404 page must not declare a canonical URL')

const pluginData = JSON.parse(await readFile(path.join(distDir, 'plugins', 'plugins.json'), 'utf8'))
const pluginRoutes = [
  { route: '/plugins/', file: path.join(distDir, 'plugins', 'index.html'), lang: 'zh-CN', minDescription: 25 },
  { route: '/en/plugins/', file: path.join(distDir, 'en', 'plugins', 'index.html'), lang: 'en', minDescription: 50 },
]

function resolveDistAsset(href, fromFile) {
  if (href.startsWith('/')) return path.join(distDir, href.replace(/^\//, ''))
  return path.resolve(path.dirname(fromFile), href)
}

for (const plugin of pluginRoutes) {
  let pluginHtml
  try {
    pluginHtml = await readFile(plugin.file, 'utf8')
  } catch {
    failures.push(`${plugin.route}: missing prerendered HTML`)
    continue
  }
  const pluginJsonLd = jsonLdValue(pluginHtml)
  const pluginTypes = graphTypes(pluginJsonLd)
  const pluginTitle = pluginHtml.match(/<title>([^<]+)<\/title>/)?.[1]
  const pluginDescription = metaValue(pluginHtml, 'name', 'description')
  const pluginCssHref = pluginHtml.match(/<link rel="stylesheet" href="([^"]+)"/i)?.[1]
  const itemList = pluginJsonLd?.['@graph']?.find((node) => node['@type'] === 'ItemList')

  record(pluginHtml.includes(`<html lang="${plugin.lang}"`), `${plugin.route}: lang mismatch`)
  record(Boolean(pluginTitle && pluginTitle.length >= 15 && pluginTitle.length <= 75), `${plugin.route}: invalid title`)
  record(Boolean(pluginDescription && pluginDescription.length >= plugin.minDescription && pluginDescription.length <= 180), `${plugin.route}: invalid description`)
  record((pluginHtml.match(/<h1\b/g) ?? []).length === 1, `${plugin.route}: expected exactly one h1`)
  record(canonicalValue(pluginHtml) === routeUrl(plugin.route), `${plugin.route}: canonical mismatch`)
  record(metaValue(pluginHtml, 'property', 'og:url') === routeUrl(plugin.route), `${plugin.route}: og:url mismatch`)
  record((pluginHtml.match(/rel="alternate" hreflang=/g) ?? []).length === 3, `${plugin.route}: hreflang set incomplete`)
  record(!/(?:fonts\.googleapis\.com|fonts\.loli\.net)/.test(pluginHtml), `${plugin.route}: third-party font stylesheet remains`)
  record((pluginHtml.match(/data-prerendered="true"/g) ?? []).length === pluginData.plugins.length, `${plugin.route}: plugin list was not fully prerendered`)
  record((pluginHtml.match(/<article class="mk-card[^"]*" data-prerendered="true">[\s\S]*?<h3>/g) ?? []).length === pluginData.plugins.length, `${plugin.route}: prerendered cards must use h3, not section-level h2`)
  record((pluginHtml.match(/<h2\b/g) ?? []).length <= 4, `${plugin.route}: too many h2s; plugin names should not compete with section titles`)
  record(pluginTypes.has('WebSite'), `${plugin.route}: WebSite structured data missing`)
  record(pluginTypes.has('CollectionPage'), `${plugin.route}: CollectionPage structured data missing`)
  record(pluginTypes.has('BreadcrumbList'), `${plugin.route}: BreadcrumbList structured data missing`)
  record(pluginTypes.has('ItemList'), `${plugin.route}: ItemList structured data missing`)
  record(itemList?.numberOfItems === pluginData.plugins.length, `${plugin.route}: ItemList count mismatch`)
  if (plugin.lang === 'en') {
    record(Boolean(pluginTitle && /[A-Za-z]/.test(pluginTitle) && !pluginTitle.includes('插件市场')), `${plugin.route}: title should be English`)
  }
  if (pluginCssHref) {
    try {
      await access(resolveDistAsset(pluginCssHref, plugin.file))
    } catch {
      failures.push(`${plugin.route}: missing generated stylesheet ${pluginCssHref}`)
    }
  } else {
    failures.push(`${plugin.route}: stylesheet link missing`)
  }
}

const sitemap = await readFile(path.join(distDir, 'sitemap.xml'), 'utf8')
const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
for (const route of [...expectedRoutes, '/plugins/', '/en/plugins/']) {
  record(sitemapLocations.includes(routeUrl(route)), `sitemap: missing ${route}`)
}
record(sitemapLocations.length === expectedRoutes.length + 2, 'sitemap: unexpected or duplicate URLs')
record((sitemap.match(/hreflang="x-default"/g) ?? []).length === expectedRoutes.length + 2, 'sitemap: x-default annotations incomplete')
record(!sitemap.includes('tui-join.chimneys.ai'), 'sitemap: cross-domain URL should not be listed')

const robots = await readFile(path.join(distDir, 'robots.txt'), 'utf8')
const sitemapDirectives = robots.match(/^Sitemap:\s*.+$/gim) ?? []
record(sitemapDirectives.length === 1, `robots.txt: expected one Sitemap directive, found ${sitemapDirectives.length}`)
record(sitemapDirectives[0]?.trim() === `Sitemap: ${routeUrl('/sitemap.xml')}`, 'robots.txt: Sitemap URL mismatch')

const manifest = JSON.parse(await readFile(path.join(distDir, 'site.webmanifest'), 'utf8'))
record(manifest.name.includes('dsh-TUI'), 'web manifest: project name missing')
record(manifest.start_url === '/', 'web manifest: canonical start_url missing')

const llms = await readFile(path.join(distDir, 'llms.txt'), 'utf8')
for (const term of ['dsh-TUI', 'DSHTUI', 'dsh-tui', 'DSH TUI', 'DeepSeek Harness']) {
  record(llms.includes(term), `llms.txt: missing ${term}`)
}

if (failures.length) {
  console.error(`SEO checks failed (${failures.length}):`)
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log(`SEO checks passed: ${expectedRoutes.length + 2} indexable routes, ${titles.size} unique content titles, ${pluginData.plugins.length} prerendered plugins, ${pictureCount} responsive pictures.`)
