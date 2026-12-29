import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

import { activate, deactivate } from '../../lib/extension/main.js'

const dirs = []

afterEach(() => {
  try { deactivate() } catch { /* ignore */ }
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true })
})

function context() {
  const dataPath = mkdtempSync(join(tmpdir(), 'zdb-ext-'))
  dirs.push(dataPath)
  const views = new Map()
  const commands = new Map()
  return {
    views,
    commands,
    ctx: {
      extension: { id: 'zcode-ide-database', version: '0.1.0', path: process.cwd(), dataPath },
      log: { info: () => {}, warn: () => {}, error: () => {} },
      commands: { register: (id, run) => commands.set(id, run) },
      views: { register: (id, def) => views.set(id, def), open: async () => {} },
    },
  }
}

describe('ZCode extension entry', () => {
  it('registers the database view, API tool and open command', async () => {
    const { ctx, views, commands } = context()
    await activate(ctx)
    expect([...views.keys()]).toEqual(['database'])
    expect([...commands.keys()]).toEqual(['open-database'])
    expect(views.get('database').entry).toBe('./extension-view-database.js')
    expect(views.get('database').tools.api).toBeDefined()
  })

  it('serves panel API calls from the view tool', async () => {
    const { ctx, views } = context()
    await activate(ctx)
    const api = views.get('database').tools.api
    const status = await api.run({ path: '/status' }, { view: {} })
    expect(status.ok).toBe(true)
    expect(status.data.env.pluginVersion).toBe('0.1.0')
    expect(status.data.config.connections).toEqual([])

    const saved = await api.run({
      path: '/connections/save',
      body: { name: 'Local', driver: 'sqlite', database: ':memory:' },
    }, { view: {} })
    expect(saved.ok).toBe(true)
    expect(saved.data.connection.name).toBe('Local')

    const invalid = await api.run({ path: '/query', body: { id: 'missing', sql: 'SELECT 1' } }, { view: {} })
    expect(invalid.ok).toBe(false)
    expect(invalid.error.code).toBe('not-found')
  })

  it('opens the app-scoped database view from the command', async () => {
    const { ctx, commands, views } = context()
    const opened = []
    ctx.views.open = async (...args) => { opened.push(args) }
    await activate(ctx)
    await commands.get('open-database')({ scope: { kind: 'app' } })
    expect(opened).toEqual([['database', 'app']])
    expect(views.size).toBe(1)
  })

  it('returns an error envelope for invalid view tool input', async () => {
    const { ctx, views } = context()
    await activate(ctx)
    const api = views.get('database').tools.api
    expect((await api.run(null, { view: {} })).error.code).toBe('invalid')
    expect((await api.run({ path: '/status', body: [] }, { view: {} })).error.code).toBe('invalid')
  })
})
