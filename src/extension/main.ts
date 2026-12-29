import { createPluginPaths } from '../host/paths.js'
import { DatabaseRuntime } from '../host/runtime.js'

/**
 * Minimal structural view of the ZCode extension API the plugin uses. Kept
 * local so the bundle has no build-time dependency on the host's type package.
 */
interface ExtensionLog {
  info(...args: unknown[]): void
  warn(...args: unknown[]): void
  error(...args: unknown[]): void
}

interface ViewInstance {
  readonly id: string
  readonly viewId: string
  readonly scope: unknown
  readonly sessionId?: string
}

interface ViewCall {
  view: ViewInstance
}

interface ViewTool {
  description?: string
  inputSchema?: Record<string, unknown>
  run(input: unknown, call: ViewCall): unknown
}

interface ViewDefinition {
  entry: string
  tools?: Record<string, ViewTool>
  resources?: Record<string, unknown>
}

interface ExtensionContext {
  extension: { id: string; version: string; path: string; dataPath: string }
  log: ExtensionLog
  commands: { register(id: string, run: (call: { scope: unknown; args?: unknown }) => unknown): unknown }
  views: {
    register(id: string, definition: ViewDefinition): unknown
    open(id: string, scope?: unknown): Promise<void>
  }
}

let runtime: DatabaseRuntime | undefined

function loggerOf(ctx: ExtensionContext): (message: string) => void {
  return (message: string) => {
    try {
      ctx.log.info(message)
    } catch {
      // The extension process may already be shutting down; never fail a request over a log line.
      console.error(`[zcode-ide-database] ${message}`)
    }
  }
}

export async function activate(ctx: ExtensionContext): Promise<void> {
  const paths = createPluginPaths({
    root: ctx.extension.path,
    dataDir: ctx.extension.dataPath,
    version: ctx.extension.version,
  })
  const log = loggerOf(ctx)
  const current = new DatabaseRuntime({ paths, log })
  runtime = current

  ctx.views.register('database', {
    entry: './extension-view-database.js',
    tools: {
      api: {
        description: 'Database panel API',
        inputSchema: {
          type: 'object',
          properties: {
            path: { type: 'string', description: 'Panel API path, e.g. /status' },
            body: { type: 'object', description: 'JSON request body' },
          },
          required: ['path'],
        },
        run: async (input) => {
          if (input === null || typeof input !== 'object' || Array.isArray(input)) {
            return { ok: false, error: { code: 'invalid', message: '入参必须是对象' } }
          }
          const request = input as Record<string, unknown>
          const path = typeof request.path === 'string' ? request.path : ''
          if (path === '') {
            return { ok: false, error: { code: 'invalid', message: '缺少接口路径' } }
          }
          const rawBody = request.body
          if (rawBody !== undefined && rawBody !== null && (typeof rawBody !== 'object' || Array.isArray(rawBody))) {
            return { ok: false, error: { code: 'invalid', message: '请求体必须是对象' } }
          }
          return current.api(path, (rawBody ?? {}) as Record<string, unknown>)
        },
      },
    },
  })

  ctx.commands.register('open-database', async () => {
    await ctx.views.open('database', 'app')
  })

  log(`activated v${paths.version}; data dir ${paths.dataDir}`)
}

export function deactivate(): void {
  const current = runtime
  runtime = undefined
  try {
    current?.dispose()
  } catch {
    // teardown is best-effort; the extension process exits shortly after
  }
}
