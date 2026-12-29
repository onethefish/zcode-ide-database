import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { createDatabaseTools } from '../../lib/host/tools.js'

/**
 * The ZCode plugin manifest, its MCP declaration and the registered tool set
 * must stay in sync: the extension entry and the MCP server are separate
 * artifacts assembled from one source tree.
 */
describe('ZCode plugin manifest', () => {
  const manifest = JSON.parse(readFileSync('plugin/.zcode-plugin/plugin.json', 'utf8'))
  const packageJson = JSON.parse(readFileSync('package.json', 'utf8'))
  const mcp = JSON.parse(readFileSync('plugin/.mcp.json', 'utf8'))
  const tools = createDatabaseTools({})

  it('keeps the manifest version in sync with package.json', () => {
    expect(manifest.name).toBe('zcode-ide-database')
    expect(manifest.version).toBe(packageJson.version)
  })

  it('declares the extension entry, database view and open command', () => {
    expect(manifest.extension.engines.zcode).toMatch(/^\^\d+\.\d+\.\d+$/)
    expect(manifest.extension.main).toBe('./extension-main.mjs')
    const commandIds = manifest.extension.contributes.commands.map((entry) => entry.id)
    expect(commandIds).toContain('open-database')
    const viewIds = manifest.extension.contributes.views.map((entry) => entry.id)
    expect(viewIds).toContain('database')
  })

  it('declares every registered agent tool through the MCP server', () => {
    // The View tool (`api`) belongs to the extension view; the 17 db_* tools
    // live in the MCP server and are generated from createDatabaseTools().
    const registered = tools.map((tool) => tool.name).sort()
    expect(registered).toHaveLength(17)
    expect(new Set(registered).size).toBe(registered.length)
    for (const tool of tools) {
      expect(tool.description.length).toBeGreaterThan(20)
      expect(tool.parameters.type).toBe('object')
    }
    expect(manifest.mcpServers).toBe('.mcp.json')
    const server = mcp.mcpServers.database
    expect(server.type).toBe('stdio')
    expect(server.command).toBe('node')
    expect(server.args).toContain('${ZCODE_PLUGIN_ROOT}/mcp-server.mjs')
  })

  it('ships every resource referenced by the manifest', () => {
    expect(existsSync('plugin/commands/database.md')).toBe(true)
    expect(existsSync('plugin/skills/zcode-database/SKILL.md')).toBe(true)
    expect(existsSync('bridge/dsh-db-bridge.jar')).toBe(true)
  })
})
