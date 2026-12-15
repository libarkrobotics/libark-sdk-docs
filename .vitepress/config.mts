import { defineConfig } from 'vitepress'
import { readFile, readdir, mkdir, copyFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { sidebars } from './navigation'
import products from './products.json'

const root = fileURLToPath(new URL('../', import.meta.url))
const base = process.env.DOCS_BASE || '/'
if (!/^\/(?:[\w.-]+\/)*$/.test(base)) throw new Error('DOCS_BASE 必须为 / 或 /目录/ 形式')
const examples = (await Promise.all(products.map(async product =>
  (await readdir(resolve(root, product.id))).filter(name => name.endsWith('.py'))
    .map(name => ({ name, productId: product.id, source: resolve(root, product.id, name) }))
))).flat()

export default defineConfig({
  lang: 'zh-CN',
  title: 'Libark SDK 文档',
  description: 'Libark 机器人 SDK 使用指南、API 参考与示例程序',
  srcDir: 'docs',
  base,
  appearance: true,
  cleanUrls: false,
  useWebFonts: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }]
  ],
  transformPageData(page) {
    const product = products.find(item => page.relativePath.startsWith(`${item.id}/`))
    if (product) page.title = `${product.name} · ${page.title}`
  },
  themeConfig: {
    logo: { light: '/libark-logo.svg', dark: '/libark-logo-dark.svg', alt: 'Libark · Robotics for human freedom.' },
    siteTitle: false,
    nav: [
      { text: '文档首页', link: '/', activeMatch: '^/$' },
      { text: '产品文档', activeMatch: `^/(robots|(?:${products.map(product => product.id).join('|')})/)`, items: [
        { text: '文档总览', link: '/robots' },
        ...products.map(product => ({ text: `${product.name} SDK`, link: product.guide }))
      ] },
      { text: 'Libark 官网', link: 'https://libark.cn/', target: '_blank', rel: 'noopener noreferrer' }
    ],
    sidebar: sidebars,
    outline: { level: [2, 3], label: '本页内容' },
    docFooter: { prev: '上一页', next: '下一页' },
    sidebarMenuLabel: '文档目录',
    returnToTopLabel: '返回顶部',
    skipToContentLabel: '跳转到正文',
    darkModeSwitchLabel: '主题',
    darkModeSwitchTitle: '切换到深色模式',
    lightModeSwitchTitle: '切换到浅色模式',
    externalLinkIcon: true,
    notFound: { title: '页面未找到', quote: '请检查地址，或通过导航和搜索查找所需内容。', linkLabel: '返回文档首页', linkText: '返回文档首页' },
    search: {
      provider: 'local',
      options: {
        detailedView: false,
        _render(source, env, markdown) {
          const html = markdown.render(source, env)
          if (env.frontmatter?.search === false) return ''
          const product = products.find(item => env.relativePath.startsWith(`${item.id}/`))
          return product ? html.replace(/(<h1\b[^>]*>)/, `$1${product.name} · `) : html
        },
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详细内容', resetButtonTitle: '清空搜索',
            backButtonTitle: '返回', noResultsText: '没有找到相关内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭', selectKeyAriaLabel: '回车键选择', navigateUpKeyAriaLabel: '向上切换', navigateDownKeyAriaLabel: '向下切换', closeKeyAriaLabel: 'Esc 键关闭' }
          }
        },
        miniSearch: {
          options: {
            tokenize: (text: string) => Array.from(new Intl.Segmenter('zh-CN', { granularity: 'word' }).segment(text))
              .filter(part => part.isWordLike).map(part => part.segment),
            processTerm: (term: string) => term.toLowerCase()
          },
          searchOptions: { prefix: true, fuzzy: 0.2 }
        }
      }
    }
  },
  vite: {
    plugins: [{
      name: 'libark-example-downloads',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const path = (req.url || '').split('?')[0]
          const example = examples.find(item => path === `${base}${item.productId}/examples/code/${item.name}`)
          if (!example) return next()
          try {
            const content = await readFile(example.source)
            res.setHeader('Content-Type', 'text/plain; charset=utf-8')
            res.setHeader('Content-Disposition', `attachment; filename="${example.name}"`)
            res.end(content)
          } catch (error) { next(error) }
        })
      }
    }]
  },
  async buildEnd(site) {
    await Promise.all(examples.map(async example => {
      const destination = resolve(site.outDir, example.productId, 'examples/code')
      await mkdir(destination, { recursive: true })
      await copyFile(example.source, resolve(destination, example.name))
    }))
  }
})
