import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

import { createPluginPaths } from '../../lib/host/paths.js'
import { DatabaseRuntime } from '../../lib/host/runtime.js'

const children = []
const dirs = []

afterEach(() => {
  for (const child of children.splice(0)) {
    try { child.kill() } catch { /* ignore */ }
  }
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true })
})

function startServer() {
  const dataDir = mkdtempSync(join(tmpdir(), 'zdb-mcp-'))
  dirs.push(dataDir)
  const child = spawn(process.execPath, ['lib/mcp/main.js'], {
    cwd: process.cwd(),
    env: { ...process.env, ZCODE_PLUGIN_ROOT: process.cwd(), ZCODE_PLUGIN_DATA: dataDir },
    stdio: ['pipe', 'pipe', 'pipe'],
  })
  children.push(child)
  let buffer = ''
  let seq = 0
  const pending = new Map()
  child.stdout.setEncoding('utf8')
  child.stdout.on('data', (chunk) => {
    buffer += chunk
    let index
    while ((index = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, index).trim()
      buffer = buffer.slice(index + 1)
      if (line === '') continue
      const message = JSON.parse(line)
      if (message.id !== undefined && pending.has(message.id)) {
        pending.get(message.id)(message)
        pending.delete(message.id)
      }
    }
  })
  const call = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq
      pending.set(id, (message) => (message.error ? reject(new Error(message.error.message)) : resolve(message.result)))
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
      setTimeout(() => {
        if (pending.has(id)) {
          pending.delete(id)
          reject(new Error(`timeout calling ${method}`))
        }
      }, 15_000).unref()
    })
  const tool = async (name, args = {}) => {
    const result = await call('tools/call', { name, arguments: args })
    const text = result.content?.[0]?.text ?? ''
    if (result.isError) throw new Error(text)
    return JSON.parse(text)
  }
  return { child, dataDir, call, tool }
}

describe('MCP stdio server', () => {
  it('handshakes and exposes the 17 database tools', async () => {
    const { call } = startServer()
    const init = await call('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'test', version: '1' },
    })
    expect(init.protocolVersion).toBe('2024-11-05')
    expect(init.serverInfo.name).toBe('zcode-ide-database')
    const listed = await call('tools/list')
    expect(listed.tools.map((tool) => tool.name).sort()).toEqual([
      'db_create_connection',
      'db_delete_connection',
      'db_describe_table',
      'db_download_driver',
      'db_execute_sql',
      'db_explain',
      'db_get_ddl',
      'db_list_connections',
      'db_list_objects',
      'db_list_schemas',
      'db_redis_command',
      'db_redis_inspect',
      'db_redis_scan',
      'db_refresh_connection',
      'db_search_local_drivers',
      'db_test_connection',
      'db_update_connection',
    ])
    for (const tool of listed.tools) {
      expect(tool.inputSchema.type).toBe('object')
    }
    await expect(call('tools/call', { name: 'missing_tool', arguments: {} })).rejects.toThrow(/unknown tool/)
  })

  it('shares connections.json with the panel runtime and reloads after an external write', async () => {
    const { dataDir, call, tool } = startServer()
    await call('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 't', version: '1' },
    })
    expect((await tool('db_list_connections', { includeDrivers: false })).connections).toEqual([])

    // Simulate the extension process saving a connection after the MCP server started.
    const paths = createPluginPaths({ root: process.cwd(), dataDir })
    const panel = new DatabaseRuntime({ paths, log: () => {} })
    const saved = await panel.api('/connections/save', { name: 'Panel SQLite', driver: 'sqlite', database: ':memory:' })
    expect(saved.ok).toBe(true)
    panel.dispose()

    const listed = await tool('db_list_connections', { includeDrivers: false })
    expect(listed.connections.map((entry) => entry.name)).toEqual(['Panel SQLite'])

    const deleted = await tool('db_delete_connection', { connection: 'Panel SQLite', permanent: true, confirm: true })
    expect(deleted.deleted.name).toBe('Panel SQLite')
  })
})
