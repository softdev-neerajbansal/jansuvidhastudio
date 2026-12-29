/**
 * Runs after `vite build` (see package.json "build").
 *
 * For every route in src/routes.js it writes dist/<path>/index.html with that
 * page's own <title>, description, canonical URL, breadcrumb JSON-LD and a
 * plain-HTML copy of the page's text inside #root. Apache serves these files
 * directly, so search engines see real content for each URL without running
 * JavaScript. React replaces the #root content when the app loads.
 *
 * Also writes dist/404.html (noindex) and dist/sitemap.xml.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ROUTES, NOT_FOUND, SITE_URL, SITE_NAME, CONTENT_UPDATED, TOOL_ROUTES, INFO_ROUTES } from '../src/routes.js'
import { GUIDES } from '../src/content/guides.js'
import { INFO_PAGES } from '../src/content/infoPages.js'
import { TOOL_EXTRAS, HOME_FAQS } from '../src/content/toolExtras.js'

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/* Replace exactly one occurrence, or fail the build loudly */
function swap(html, re, replacement, label) {
  const matches = html.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'))
  if (!matches || matches.length !== 1) throw new Error(`prerender: expected one ${label} in dist/index.html, found ${matches ? matches.length : 0}`)
  return html.replace(re, replacement)
}

function sectionsHtml(sections) {
  return sections.map(s => [
    s.h ? `<h2>${esc(s.h)}</h2>` : '',
    ...(s.p || []).map(p => `<p>${esc(p)}</p>`),
    s.list ? `<ul>${s.list.map(li => `<li>${esc(li)}</li>`).join('')}</ul>` : '',
  ].join('')).join('\n')
}

const navHtml = () =>
  `<nav aria-label="Site"><ul>${[...ROUTES.filter(r => r.kind !== 'info'), ...INFO_ROUTES]
    .map(r => `<li><a href="${r.path}">${esc(r.name || 'Home')}</a></li>`).join('')}</ul></nav>`

function bodyFor(route) {
  if (route.kind === 'home') {
    return `<h1>Free tools for everyday Indian paperwork</h1>
<p>${esc(route.desc)}</p>
<ul>${TOOL_ROUTES.map(r => `<li><a href="${r.path}">${esc(r.name)}</a> – ${esc(r.desc)}</li>`).join('')}</ul>
<h2>Frequently asked questions</h2>
${HOME_FAQS.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
  }
  if (route.kind === 'tool') {
    const g = GUIDES[route.id]
    const x = TOOL_EXTRAS[route.id]
    return `<h1>${esc(route.name)}</h1>
<p>${esc(route.desc)}</p>
<h2>How to use</h2>
<ol>${x.howTo.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
<h2>${esc(g.heading)}</h2>
${g.intro.map(p => `<p>${esc(p)}</p>`).join('')}
${sectionsHtml(g.sections)}
<h2>Official portal</h2>
<p><a href="${x.official.url}" rel="noopener">${esc(x.official.label)}</a> – ${esc(x.official.note)}</p>
<h2>Stay safe</h2>
<ul>${x.safety.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
<h2>Related tools</h2>
<ul>${x.related.map(id => ROUTES.find(r => r.id === id)).map(r => `<li><a href="${r.path}">${esc(r.name)}</a></li>`).join('')}</ul>
<h2>Frequently asked questions</h2>
${g.faqs.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}
<p>Source: ${esc(g.source)}</p>`
  }
  const page = INFO_PAGES[route.id]
  return `<h1>${esc(page.heading)}</h1>
${page.updated ? `<p>Last updated: ${esc(page.updated)}</p>` : ''}
${sectionsHtml(page.sections)}`
}

function faqSchema(route) {
  const faqs = route.kind === 'home' ? HOME_FAQS : route.kind === 'tool' ? GUIDES[route.id].faqs : null
  if (!faqs) return ''
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>\n`
}

function breadcrumb(route) {
  if (route.kind === 'home') return ''
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: route.name, item: SITE_URL + route.path },
    ],
  }
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>\n`
}

function render(route) {
  const url = route.path ? SITE_URL + route.path : null
  let html = template
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`, '<title>')
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(route.desc)}" />`, 'meta description')
  html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(route.title)}" />`, 'og:title')
  html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(route.desc)}" />`, 'og:description')
  html = swap(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(route.title)}" />`, 'twitter:title')
  html = swap(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(route.desc)}" />`, 'twitter:description')
  if (url) {
    html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`, 'canonical')
    html = swap(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`, 'og:url')
    html = html.replace('</head>', `${breadcrumb(route)}${faqSchema(route)}</head>`)
    html = swap(html, /<div id="root"><\/div>/,
      `<div id="root"><div style="max-width:72rem;margin:0 auto;padding:1.5rem 1rem 3rem;line-height:1.6">${navHtml()}\n<main>${bodyFor(route)}</main></div></div>`, '#root')
  } else {
    // 404 page: never indexed, no canonical
    html = swap(html, /<link rel="canonical"[^>]*>\n?/, '', 'canonical')
    html = swap(html, /<meta property="og:url"[^>]*>\n?/, '', 'og:url')
    html = swap(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />', 'robots')
  }
  return html
}

/* Pages */
for (const route of ROUTES) {
  const dir = path.join(DIST, route.path)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), render(route))
}
fs.writeFileSync(path.join(DIST, '404.html'), render(NOT_FOUND))

/* Sitemap. Pages with the hourly job/result feed change every day, so they get the build date. */
const BUILD_DATE = new Date().toISOString().slice(0, 10)
const LIVE_FEED = new Set(['jobs', 'sarkari', 'home'])
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(r => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${LIVE_FEED.has(r.id) ? BUILD_DATE : CONTENT_UPDATED}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap)

console.log(`prerender: wrote ${ROUTES.length} pages + 404.html + sitemap.xml`)
