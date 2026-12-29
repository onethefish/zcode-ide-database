import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { build } from 'esbuild'

const root = process.cwd()
const outDir = join(root, 'plugins', 'zcode-ide-database')

await rm(outDir, { recursive: true, force: true })
await mkdir(outDir, { recursive: true })

/** Bundle one Node entry (ESM) at the plugin root. */
async function buildNode(entry, outfile) {
  const result = await build({
    entryPoints: [join(root, entry)],
    absWorkingDir: root,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: ['node20'],
    outfile,
    // ioredis is CommonJS and lazily requires Node builtins; give the bundled
    // code a real require() so those dynamic requires resolve in the ESM output.
    banner: { js: "import { createRequire as __zdbCreateRequire } from 'node:module'; const require = __zdbCreateRequire(import.meta.url);" },
    charset: 'utf8',
    legalComments: 'none',
    logLevel: 'warning',
    sourcemap: false,
    minify: false,
  })
  if (result.errors.length > 0) throw new Error(`esbuild failed for ${entry}`)
  console.log(`bundled ${entry} -> ${relative(root, outfile)}`)
}

await buildNode('src/extension/main.ts', join(outDir, 'extension-main.mjs'))
await buildNode('src/mcp/main.ts', join(outDir, 'mcp-server.mjs'))

// Client: a single self-contained page script inlined into the extension view HTML.
const clientResult = await build({
  entryPoints: [join(root, 'src/client/zcode-main.tsx')],
  absWorkingDir: root,
  bundle: true,
  write: false,
  platform: 'browser',
  format: 'iife',
  target: ['chrome120'],
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'warning',
  sourcemap: false,
  minify: true,
})
const clientJs = clientResult.outputFiles?.[0]?.text
if (clientJs === undefined) throw new Error('esbuild produced no client bundle')
const safeJs = clientJs.replace(/<\/script/gi, '<\/script')
const template = await readFile(join(root, 'scripts/view-template.html'), 'utf8')
const html = template.replace('/*__ZCODE_DATABASE_BUNDLE__*/', () => safeJs)
await writeFile(join(outDir, 'extension-view-database.js'), html, 'utf8')
console.log(`bundled view page (${(html.length / 1024).toFixed(0)} KiB)`)

// Static plugin files.
const copies = [
  ['plugin/.zcode-plugin/plugin.json', '.zcode-plugin/plugin.json'],
  ['plugin/.mcp.json', '.mcp.json'],
  ['plugin/icon.svg', 'icon.svg'],
  ['plugin/commands/database.md', 'commands/database.md'],
  ['plugin/skills/zcode-database/SKILL.md', 'skills/zcode-database/SKILL.md'],
  ['bridge/dsh-db-bridge.jar', 'bridge/dsh-db-bridge.jar'],
  ['README.md', 'README.md'],
  ['LICENSE', 'LICENSE'],
]
for (const [from, to] of copies) {
  const source = join(root, from)
  if (!existsSync(source)) {
    if (from === '.zcode-plugin/plugin.json') continue
    throw new Error(`missing plugin file: ${from}`)
  }
  const dest = join(outDir, to)
  await mkdir(dirname(dest), { recursive: true })
  await copyFile(source, dest)
}
// Keep the source manifest at the project root too so the project itself can be inspected as a plugin.
await mkdir(join(root, '.zcode-plugin'), { recursive: true })
await copyFile(join(root, 'plugin/.zcode-plugin/plugin.json'), join(root, '.zcode-plugin/plugin.json'))
console.log(`plugin assembled: ${outDir}`)
