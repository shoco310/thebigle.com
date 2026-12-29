// vite build の後に実行し、各ページの静的HTML・sitemap.xml・robots.txt を dist に書き出す。
// SITE_NOINDEX=1 を付けると、全ページを検索エンジンの対象外にする（プレビュー用）。
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'node_modules/.tmp/ssr')
const previewOnly = process.env.SITE_NOINDEX === '1'

const { PAGES, ROUTES, SITE_URL, render } = await import(path.join(ssrDir, 'entry-server.js'))
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function replaceBlock(html, name, content) {
  const re = new RegExp(`<!--${name}:start-->[\\s\\S]*?<!--${name}:end-->`)
  if (!re.test(html)) throw new Error(`index.html に ${name} の目印がありません`)
  return html.replace(re, () => content)
}

function head(route) {
  const url = SITE_URL + route.path
  const title = esc(route.title)
  const description = esc(route.description)
  const noindex = previewOnly || route.noindex
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    route.jsonLd &&
      `<script type="application/ld+json">${JSON.stringify(route.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

for (const route of PAGES) {
  let html = replaceBlock(template, 'head', head(route))
  html = replaceBlock(html, 'app', render(route))
  const file = path.join(dist, route.path.endsWith('/') ? `${route.path}index.html` : route.path)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

const urls = ROUTES.filter((r) => !r.noindex).map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`)
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await writeFile(
  path.join(dist, 'robots.txt'),
  previewOnly
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
)
await rm(ssrDir, { recursive: true, force: true })

console.log(`prerendered ${PAGES.length} pages${previewOnly ? ' (noindex)' : ''}`)
