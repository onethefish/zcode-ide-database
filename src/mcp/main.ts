import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { pluginPaths } from '../host/paths.js'
import { DatabaseRuntime } from '../host/runtime.js'

/**
 * Minimal MCP stdio server exposing the database agent tools. It deliberately
 * implements only the JSON-RPC methods needed by ZCode's MCP client
 * (initialize / ping / tools/list / tools/call) and writes diagnostics to
 * stderr so stdout stays a clean protocol channel.
 */
const PROTOCOL_VERSION = '2024-11-05'
const NOTIFY = Symbol('notification')

interface JsonRpcMessage {
  jsonrpc?: string
  id?: string | number | null
  method?: string
  params?: unknown
}

function reply(id: string | number | null | undefined | typeof NOTIFY, result: unknown): void {
  if (id === NOTIFY) return
  process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', id: id ?? null, result })}\n`)
}

function replyError(id: string | number | null | undefined | typeof NOTIFY, code: number, message: string): void {
  if (id === NOTIFY && code !== -32700 && code !== -32600) return
  process.stdout.write(
    `${JSON.stringify({ jsonrpc: '2.0', id: id === NOTIFY ? null : (id ?? null), error: { code, message } })}\n`,
  )
}

function log(message: string): void {
  process.stderr.write(`[zcode-ide-database] ${message}\n`)
}

function readVersion(root: string): string {
  for (const relative of ['.zcode-plugin/plugin.json', 'package.json']) {
    try {
      const parsed = JSON.parse(readFileSync(join(root, relative), 'utf8')) as { version?: string }
      if (typeof parsed.version === 'string' && parsed.version !== '') return parsed.version
    } catch {
      // fall through
    }
  }
  return '0.0.0'
}

function errorText(error: unknown): string {
  if (error instanceof Error) return error.message
  return String(error)
}

function main(): void {
  const paths = pluginPaths()
  const version = readVersion(paths.root)
  const runtime = new DatabaseRuntime({ paths, log })
  const tools = runtime.tools()
  const byName = new Map(tools.map((tool) => [tool.name, tool]))
  const listedTools = tools.map((tool) => ({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.parameters,
  }))

  let buffer = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (chunk: string) => {
    buffer += chunk
    let newline = buffer.indexOf('\n')
    while (newline >= 0) {
      const line = buffer.slice(0, newline).replace(/\r$/, '')
      buffer = buffer.slice(newline + 1)
      newline = buffer.indexOf('\n')
      if (line.trim() !== '') void handleLine(line)
    }
  })
  process.stdin.on('end', () => {
    const tail = buffer.trim()
    buffer = ''
    if (tail !== '') void handleLine(tail).finally(() => shutdown())
    else shutdown()
  })
  process.stdin.on('error', shutdown)

  let shuttingDown = false
  function shutdown(): void {
    if (shuttingDown) return
    shuttingDown = true
    try {
      runtime.dispose()
    } catch (error) {
      log(`dispose failed: ${errorText(error)}`)
    }
    // Bridge disposal schedules a short kill timer; let it fire without holding exit hostage.
    setTimeout(() => process.exit(0), 50).unref()
    process.exitCode = 0
  }

  async function handleLine(line: string): Promise<void> {
    let raw: unknown
    try {
      raw = JSON.parse(line) as unknown
    } catch {
      replyError(null, -32700, 'parse error')
      return
    }
    if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
      replyError(null, -32600, 'invalid request: batch is not supported')
      return
    }
    const message = raw as JsonRpcMessage
    const method = typeof message.method === 'string' ? message.method : ''
    const id: string | number | null | typeof NOTIFY =
      Object.hasOwn(message, 'id') ? (message.id as string | number | null) : NOTIFY
    const params =
      message.params !== null && typeof message.params === 'object' && !Array.isArray(message.params)
        ? (message.params as Record<string, unknown>)
        : {}

    if (method === 'initialize') {
      reply(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: { name: 'zcode-ide-database', version },
      })
      return
    }
    if (method === 'notifications/initialized' || method === 'notifications/cancelled') return
    if (method === 'ping') {
      reply(id, {})
      return
    }
    if (method === 'tools/list') {
      reply(id, { tools: listedTools })
      return
    }
    if (method === 'tools/call') {
      const name = typeof params.name === 'string' ? params.name : ''
      const tool = byName.get(name)
      if (tool === undefined) {
        replyError(id, -32602, `unknown tool: ${JSON.stringify(name)}`)
        return
      }
      const args = params.arguments
      if (args !== undefined && args !== null && (typeof args !== 'object' || Array.isArray(args))) {
        replyError(id, -32602, 'arguments must be an object')
        return
      }
      try {
        const value = await tool.execute((args ?? {}) as Record<string, unknown>, {})
        const text = typeof value === 'string' ? value : JSON.stringify(value)
        reply(id, { content: [{ type: 'text', text: text ?? 'null' }], isError: false })
      } catch (error) {
        reply(id, {
          content: [{ type: 'text', text: errorText(error) }],
          isError: true,
        })
      }
      return
    }
    if (method === 'resources/list') {
      reply(id, { resources: [] })
      return
    }
    if (method === 'resources/templates/list') {
      reply(id, { resourceTemplates: [] })
      return
    }
    if (method === 'prompts/list') {
      reply(id, { prompts: [] })
      return
    }
    replyError(id, -32601, `unknown method ${method}`)
  }
}

main()
