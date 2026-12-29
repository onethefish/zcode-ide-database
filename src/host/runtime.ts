import { Readable } from 'node:stream'
import type { IncomingMessage, ServerResponse } from 'node:http'

import { ROUTE_PREFIX } from '../shared/presets.js'
import { ConfigStore } from './config.js'
import { DriverManager } from './drivers.js'
import { toWireError, type WireError } from './errors.js'
import { JavaLocator } from './java.js'
import { JreManager } from './jre.js'
import type { PluginPaths } from './paths.js'
import { DescriptionPrefetcher } from './prefetch.js'
import { RedisManager } from './redis.js'
import { createRouteHandler, type RouteDeps } from './routes.js'
import type { HostContext } from './services.js'
import { SecretStore } from './secrets.js'
import { SqlService } from './sql.js'
import { StructureStore } from './structure.js'
import { createDatabaseTools, type DatabaseToolDefinition } from './tools.js'

export interface ApiEnvelope<T = unknown> {
  ok: boolean
  data?: T
  error?: WireError
}

export interface DatabaseRuntimeOptions {
  paths: PluginPaths
  log: (message: string) => void
}

/**
 * One database runtime binds the file-backed configuration and live JDBC/Redis
 * sessions for the current process. The extension process (panel) and each
 * MCP server subprocess own an instance; they share the data directory and
 * reload connections.json when the other process writes it.
 */
export class DatabaseRuntime {
  readonly paths: PluginPaths
  readonly secrets: SecretStore
  readonly config: ConfigStore
  readonly java: JavaLocator
  readonly jre: JreManager
  readonly drivers: DriverManager
  readonly sql: SqlService
  readonly redis: RedisManager
  readonly structure: StructureStore
  readonly prefetch: DescriptionPrefetcher
  readonly deps: RouteDeps

  constructor(options: DatabaseRuntimeOptions) {
    const { paths, log } = options
    this.paths = paths
    this.secrets = new SecretStore(paths.secretsFile, log)
    this.config = new ConfigStore(paths.configFile, this.secrets, log)
    this.config.load()
    this.java = new JavaLocator(paths.jreDir, paths.root)
    this.jre = new JreManager(paths, log)
    this.drivers = new DriverManager(paths, this.config, log)
    this.sql = new SqlService(paths, this.config, this.secrets, this.drivers, this.java, log)
    this.redis = new RedisManager(this.config, this.secrets, log)
    this.structure = new StructureStore(paths.structureFile, log)
    // Trashed connections keep their cached structure so restoring one stays
    // browsable offline; only a permanent delete drops the cache.
    const initial = this.config.snapshot()
    this.structure.retain([...initial.connections, ...initial.trash].map((entry) => entry.id))
    this.prefetch = new DescriptionPrefetcher({
      sql: this.sql,
      structure: this.structure,
      // Redis connections have no SQL dialect, so they never walk definitions.
      dialect: (id) => {
        const dialect = this.config.connection(id)?.dialect
        return dialect === undefined || dialect === 'redis' ? undefined : dialect
      },
      log,
    })
    this.deps = {
      ctx: {} as HostContext,
      paths,
      config: this.config,
      secrets: this.secrets,
      drivers: this.drivers,
      java: this.java,
      jre: this.jre,
      sql: this.sql,
      redis: this.redis,
      structure: this.structure,
      prefetch: this.prefetch,
      log,
    }
  }

  /** Pick up config/secrets written by the other process before each request. */
  refresh(): void {
    this.config.refreshIfChanged()
  }

  /** In-process replacement for the HTTP panel API used by the extension view. */
  async api(path: string, body: Record<string, unknown> = {}): Promise<ApiEnvelope> {
    this.refresh()
    return invokeRoute(this.deps, path, body)
  }

  /** Agent tools with cross-process config refresh and MCP-friendly shapes. */
  tools(): DatabaseToolDefinition[] {
    return createDatabaseTools({
      config: this.config,
      drivers: this.drivers,
      sql: this.sql,
      redis: this.redis,
      paths: this.paths,
      structure: this.structure,
      prefetch: this.prefetch,
    }).map((tool) => ({
      ...tool,
      execute: async (args, ctx) => {
        this.refresh()
        return tool.execute(args, ctx)
      },
    }))
  }

  dispose(): void {
    this.structure.flush()
    void this.sql.dispose()
    void this.redis.dispose()
  }
}

/**
 * Route handlers are written against Node's request/response pair. Feeding one
 * through an in-memory request keeps a single implementation for both the
 * panel tools and the integration tests instead of maintaining a second switch.
 */
export async function invokeRoute(
  deps: RouteDeps,
  path: string,
  body: Record<string, unknown> = {},
): Promise<ApiEnvelope> {
  const handler = createRouteHandler(deps)
  const request = Readable.from([Buffer.from(JSON.stringify(body ?? {}), 'utf8')]) as unknown as IncomingMessage
  Object.assign(request, {
    method: 'POST',
    url: `${ROUTE_PREFIX}${path}`,
    headers: { 'content-type': 'application/json' },
  })
  let resolveResponse: (value: { status: number; payload: string }) => void
  const responseDone = new Promise<{ status: number; payload: string }>((resolve) => {
    resolveResponse = resolve
  })
  let status = 200
  let finished = false
  let headerSent = false
  const response = {
    get statusCode(): number {
      return status
    },
    set statusCode(value: number) {
      status = value
    },
    get headersSent(): boolean {
      return headerSent
    },
    req: undefined,
    setHeader(): void {
      headerSent = true
    },
    getHeader(): undefined {
      return undefined
    },
    end(chunk?: unknown): void {
      if (finished) return
      finished = true
      const payload = Buffer.isBuffer(chunk)
        ? chunk.toString('utf8')
        : typeof chunk === 'string'
          ? chunk
          : chunk === undefined || chunk === null
            ? ''
            : Buffer.from(chunk as Uint8Array).toString('utf8')
      resolveResponse({ status, payload })
    },
  } as unknown as ServerResponse

  try {
    await handler(request, response)
  } catch (error) {
    if (!finished) {
      const { body: wire } = toWireError(error)
      return { ok: false, error: wire }
    }
  }
  if (!finished) {
    return { ok: false, error: { code: 'internal', message: `接口没有返回响应：${path}` } }
  }
  const { status: statusCode, payload } = await responseDone
  try {
    const parsed = JSON.parse(payload) as ApiEnvelope
    if (typeof parsed === 'object' && parsed !== null && typeof parsed.ok === 'boolean') return parsed
    return { ok: false, error: { code: 'internal', message: `接口返回了无效响应（HTTP ${statusCode}）` } }
  } catch {
    return { ok: false, error: { code: 'internal', message: `接口返回了无法解析的响应（HTTP ${statusCode}）` } }
  }
}
