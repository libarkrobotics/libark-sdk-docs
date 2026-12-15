import { readFile, readdir, stat } from 'node:fs/promises'
import { dirname, resolve, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createMarkdownRenderer } from 'vitepress'

const root = fileURLToPath(new URL('../', import.meta.url))
const excluded = new Set(['node_modules', '.git', '.venv', 'dist', 'cache', 'dist-subpath', '.temp', '__pycache__'])
async function walk(directory) {
  const files = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (excluded.has(entry.name) || /\.(whl|py[co])$/.test(entry.name)) continue
    const path = resolve(directory, entry.name)
    if (entry.isSymbolicLink()) throw new Error(`Unsupported material symlink: ${path}`)
    if (entry.isDirectory()) files.push(...await walk(path))
    else files.push(path)
  }
  return files
}
const files = (await walk(root)).sort((a, b) => relative(root, a) < relative(root, b) ? -1 : 1)
const md = await createMarkdownRenderer(resolve(root, 'docs'))
const headings = new Map()
function contained(path) { return !relative(root, path).startsWith(`..${sep}`) && relative(root, path) !== '..' }
async function checkTarget(source, target) {
  const [url, fragment] = target.split('#')
  if (/^[a-z][\w+.-]*:/.test(url) || url.startsWith('//')) return
  let path = url ? resolve(dirname(source), decodeURIComponent(url)) : source
  if (!contained(path)) throw new Error(`Link outside materials: ${source}: ${target}`)
  if (!(await stat(path).catch(() => null))) throw new Error(`Broken link: ${source}: ${target}`)
  if (fragment && path.endsWith('.md')) {
    if (!headings.has(path)) headings.set(path, new Set(Array.from(md.render(await readFile(path, 'utf8')).matchAll(/<h[1-6] id="([^"]+)"/g), match => match[1])))
    if (!headings.get(path).has(decodeURIComponent(fragment))) throw new Error(`Broken anchor: ${source}: ${target}`)
  }
}
for (const file of files.filter(file => file.endsWith('.md'))) {
  const text = await readFile(file, 'utf8')
  const content = text.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
  for (const match of content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) await checkTarget(file, match[1])
  for (const match of content.matchAll(/^<<<\s+(\S+)/gm)) {
    const target = match[1].replace(/\{.*$/, '')
    await checkTarget(file, target)
  }
}
const products = JSON.parse(await readFile(resolve(root, '.vitepress/products.json'), 'utf8'))
let exampleCount = 0
for (const product of products) {
  const examples = files.filter(path => relative(root, path).startsWith(`${product.id}${sep}`) && path.endsWith('.py'))
  for (const file of examples) {
    const name = relative(resolve(root, product.id), file)
    const page = resolve(root, 'docs', product.id, 'examples', name.replace(/\.py$/, '.md'))
    const text = await readFile(page, 'utf8')
    if (!text.includes(`<<< ../../../${product.id}/${name}{python}`) || !text.includes(`<ExampleDownload file="${name}" />`)) throw new Error(`Missing example source/download: ${name}`)
  }
  exampleCount += examples.length
  const versionPage = await readFile(resolve(root, 'docs', product.id, 'version.md'), 'utf8')
  if (!versionPage.includes(`SDK ${product.version}`)) throw new Error(`SDK documentation version mismatch: ${product.id}`)
}
console.log(`Checked ${files.length} materials, links, anchors, ${exampleCount} example references and SDK version.`)
