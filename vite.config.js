import { copyFile, mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer, defineConfig, loadEnv } from 'vite'
import { seo } from './src/config/seo.js'
import { site } from './src/config.js'
import { industrialVideos } from './src/config/videos.js'
import { manufacturerAssetPaths } from './src/config/manufacturers.js'

function publicationConfig(mode, command) {
  const env = loadEnv(mode, process.cwd(), 'INFINITUM_')
  const value = (env.INFINITUM_SITE_URL ?? seo.publication.siteUrl).trim()
  const siteUrl = value ? new URL(value) : null
  if (siteUrl && (siteUrl.protocol !== 'https:' || siteUrl.username || siteUrl.password ||
    siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash || siteUrl.port)) {
    throw new Error('INFINITUM_SITE_URL debe ser el origen HTTPS del dominio definitivo.')
  }

  const enabled = env.INFINITUM_INDEXABLE ?? String(seo.publication.indexable)
  if (enabled !== 'true' && enabled !== 'false') {
    throw new Error('INFINITUM_INDEXABLE admite únicamente true o false.')
  }

  const mediaPreview = mode === 'media-preview'
  if (mediaPreview && process.env.CF_PAGES === '1') {
    throw new Error('La vista audiovisual de revisión solo puede compilarse localmente.')
  }
  const mediaPublic = env.INFINITUM_MEDIA_PUBLIC === 'true'
  const manufacturerImagesPublic = env.INFINITUM_MANUFACTURER_IMAGES_PUBLIC === 'true'
  const indexable = command === 'build' && !mediaPreview && enabled === 'true'
  if (indexable && !siteUrl) throw new Error('Confirma INFINITUM_SITE_URL antes de habilitar la indexación.')
  return { siteUrl, indexable, mediaPreview, mediaPublic, manufacturerImagesPublic }
}

function structuredData(siteUrl) {
  const absolute = (path) => new URL(path, siteUrl).href
  const id = (fragment) => siteUrl ? absolute(fragment) : fragment
  const areaServed = { '@type': 'Country', name: seo.country.name, identifier: seo.country.code }
  const organization = {
    '@type': 'Organization',
    '@id': id('#organization'),
    name: seo.name,
    description: seo.description,
    areaServed,
    ...(siteUrl && { url: siteUrl.href, logo: absolute(seo.logo.image) }),
    ...(seo.email && { email: seo.email }),
    ...(seo.sameAs.length && { sameAs: seo.sameAs }),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': id('#website'),
        name: seo.name,
        description: seo.description,
        inLanguage: seo.language,
        publisher: { '@id': organization['@id'] },
        ...(siteUrl && { url: siteUrl.href }),
      },
      ...[
        ['modernizacion', 'Modernización y retrofit de equipos Chloride', site.solutions.pillars.find(({ id }) => id === 'retrofit').description],
        ['enfoque-epc', 'Gestión técnico-comercial para proyectos EPC', site.epc.description],
      ].map(([anchor, name, description]) => ({
        '@type': 'Service',
        '@id': id('#servicio-' + anchor),
        name,
        description,
        areaServed,
        provider: { '@id': organization['@id'] },
        ...(siteUrl && { url: absolute('#' + anchor) }),
      })),
    ],
  }
}

async function prepareMedia(root, outDir, mediaPreview, paths) {
  const sourceDir = resolve(root, mediaPreview ? '.local-media' : 'public')

  for (const path of new Set(paths)) {
    const relative = path.slice(1)
    const source = resolve(sourceDir, relative)
    const info = await stat(source).catch(error => {
      if (error.code !== 'ENOENT') throw error
      throw new Error('Falta el recurso audiovisual ' + source)
    })
    if (!info.isFile() || info.size > 25 * 1024 * 1024) {
      throw new Error('El recurso audiovisual no cumple el límite de 25 MiB: ' + source)
    }
    if (mediaPreview) {
      const target = resolve(outDir, relative)
      await mkdir(dirname(target), { recursive: true })
      await copyFile(source, target)
    }
  }
}

function siteHtml({ siteUrl, indexable, mediaPreview, mediaPublic, manufacturerImagesPublic }) {
  let config
  const absolute = (path) => siteUrl ? new URL(path, siteUrl).href : path
  const image = seo.socialImage

  return {
    name: 'infinitum-html',
    configResolved(resolved) {
      config = resolved
    },
    transformIndexHtml(html) {
      const tags = [
        { tag: 'title', children: seo.title },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '64x64', href: seo.favicon } },
      ]
      const meta = (name, content, key = 'name') => tags.push({ tag: 'meta', attrs: { [key]: name, content } })
      meta('description', seo.description)
      meta('robots', indexable ? 'index, follow' : 'noindex, nofollow')
      meta('theme-color', seo.themeColor)
      for (const [key, value] of Object.entries({
        type: 'website', site_name: seo.name, locale: seo.locale, title: seo.title,
        description: seo.description, image: absolute(image.path), 'image:width': image.width,
        'image:height': image.height, 'image:type': 'image/jpeg', 'image:alt': image.alt,
      })) meta('og:' + key, value, 'property')

      for (const [key, value] of Object.entries({
        card: 'summary_large_image', title: seo.title, description: seo.description,
        image: absolute(image.path), 'image:alt': image.alt,
      })) meta('twitter:' + key, value)

      if (siteUrl) {
        meta('og:url', siteUrl.href, 'property')
        tags.push({ tag: 'link', attrs: { rel: 'canonical', href: siteUrl.href } })
      }
      tags.push({
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        children: JSON.stringify(structuredData(siteUrl)).replace(/</g, '\\u003c'),
      })

      return {
        html: html.replace('<html>', `<html lang="${seo.language}">`),
        tags: tags.map(tag => ({ ...tag, injectTo: 'head' })),
      }
    },
    async writeBundle() {
      if (config.command !== 'build' || config.build.watch || !config.build.write) return
      const outDir = resolve(config.root, config.build.outDir)
      const assets = [
        ...(mediaPreview || mediaPublic ? Object.values(industrialVideos).flatMap(({ src, poster }) => [src, poster]) : []),
        ...(mediaPreview || manufacturerImagesPublic ? manufacturerAssetPaths : []),
      ]
      if (assets.length) await prepareMedia(config.root, outDir, mediaPreview, assets)
      const entry = resolve(outDir, 'index.html')
      const renderer = await createServer({
        root: config.root,
        configFile: false,
        define: config.define,
        server: { middlewareMode: true, hmr: false, watch: null },
      })
      try {
        const [{ default: App }, html] = await Promise.all([
          renderer.ssrLoadModule('/src/App.jsx'),
          readFile(entry, 'utf8'),
        ])
        const root = '<div id="root"></div>'
        if (!html.includes(root)) throw new Error('No se encontró el contenedor HTML de INFINITUM.')
        const content = renderToString(createElement(App))
        await writeFile(entry, html.replace(root, () => `<div id="root">${content}</div>`))
      } finally {
        await renderer.close()
      }

      if (indexable) {
        const sitemap = new URL('/sitemap.xml', siteUrl).href
        const robots = await readFile(resolve(config.root, 'public/robots.txt'), 'utf8')
        await Promise.all([
          writeFile(resolve(outDir, 'robots.txt'), `${robots.trimEnd()}\nSitemap: ${sitemap}\n`),
          writeFile(resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl.href}</loc></url>\n</urlset>\n`),
        ])
      }
    },
  }
}

export default defineConfig(({ mode, command }) => {
  const publication = publicationConfig(mode, command)
  return {
    appType: 'mpa',
    define: {
      __INFINITUM_MEDIA_ENABLED__: publication.mediaPreview || publication.mediaPublic,
      __INFINITUM_MANUFACTURER_IMAGES_ENABLED__: publication.mediaPreview || publication.manufacturerImagesPublic,
    },
    ...(publication.mediaPreview && { build: { outDir: 'dist-media-preview' } }),
    plugins: [siteHtml(publication)],
  }
})
