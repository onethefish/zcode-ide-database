import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { DATA_DIR_NAME } from '../shared/presets.js'

export interface PluginPaths {
  root: string
  dataDir: string
  configFile: string
  secretsFile: string
  structureFile: string
  driversDir: string
  /** Downloaded Java runtime (`<data>/jre/bin/java`). */
  jreDir: string
  bridgeJar: string
  version: string
}

export interface PluginPathsOptions {
  /** Plugin package root (the directory that holds `.zcode-plugin/plugin.json` and `bridge/`). */
  root: string
  /** Writable per-plugin data directory (`ctx.extension.dataPath` / `$ZCODE_PLUGIN_DATA`). */
  dataDir: string
  version?: string
}

/**
 * The MCP server is launched by the ZCode CLI with `ZCODE_PLUGIN_ROOT` set. A
 * bundled script at the plugin root can also derive it from its own location
 * when it is started directly (tests, manual runs).
 */
export function resolvePluginRoot(): string {
  const envRoot = process.env.ZCODE_PLUGIN_ROOT?.trim()
  if (envRoot !== undefined && envRoot !== '') return resolve(envRoot)
  const here = dirname(fileURLToPath(import.meta.url))
  for (const candidate of [here, resolve(here, '..'), resolve(here, '..', '..')]) {
    if (existsSync(join(candidate, 'bridge', 'dsh-db-bridge.jar'))) return candidate
  }
  return here
}

/**
 * Shared data directory for both the extension process and the MCP server.
 * The extension receives `ctx.extension.dataPath`; MCP subprocesses receive
 * `ZCODE_PLUGIN_DATA` from the CLI's plugin resolver. The remaining fallbacks
 * keep tests and bare runs working.
 */
export function resolveDataDir(): string {
  for (const name of ['ZCODE_IDE_DATABASE_DATA', 'ZCODE_PLUGIN_DATA']) {
    const override = process.env[name]?.trim()
    if (override !== undefined && override !== '') return resolve(override)
  }
  return join(homedir(), '.zcode', 'data', DATA_DIR_NAME)
}

function readVersion(root: string, explicit?: string): string {
  if (explicit !== undefined && explicit.trim() !== '') return explicit.trim()
  for (const relative of ['.zcode-plugin/plugin.json', 'package.json']) {
    try {
      const parsed = JSON.parse(readFileSync(join(root, relative), 'utf8')) as { version?: string }
      if (typeof parsed.version === 'string' && parsed.version !== '') return parsed.version
    } catch {
      // keep looking
    }
  }
  return '0.0.0'
}

const cache = new Map<string, PluginPaths>()

export function createPluginPaths(options: PluginPathsOptions): PluginPaths {
  const root = resolve(options.root)
  const dataDir = resolve(options.dataDir)
  const key = `${root}\u0000${dataDir}`
  const hit = cache.get(key)
  if (hit !== undefined) return hit
  for (const dir of [dataDir, join(dataDir, 'drivers'), join(dataDir, 'logs')]) {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true, mode: 0o700 })
  }
  const paths: PluginPaths = {
    root,
    dataDir,
    configFile: join(dataDir, 'connections.json'),
    secretsFile: join(dataDir, 'secrets.json'),
    structureFile: join(dataDir, 'structure.json'),
    driversDir: join(dataDir, 'drivers'),
    jreDir: join(dataDir, 'jre'),
    bridgeJar: join(root, 'bridge', 'dsh-db-bridge.jar'),
    version: readVersion(root, options.version),
  }
  cache.set(key, paths)
  return paths
}

/** Convenience for runtimes that resolve root and data dir from the environment. */
export function pluginPaths(overrides: Partial<PluginPathsOptions> = {}): PluginPaths {
  return createPluginPaths({
    root: overrides.root ?? resolvePluginRoot(),
    dataDir: overrides.dataDir ?? resolveDataDir(),
    ...(overrides.version === undefined ? {} : { version: overrides.version }),
  })
}
