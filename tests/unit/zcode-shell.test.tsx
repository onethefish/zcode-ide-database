// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { openTableTab } from '../../src/client/tab-open'
import { ZCodeDatabaseRoot } from '../../src/client/zcode-root'

const settings = {
  maxRows: 200,
  queryTimeoutSec: 30,
  connectTimeoutSec: 10,
  javaPath: '',
  mavenMirror: 'central',
  allowAgentWrites: false,
  redisScanCount: 200,
  confirmDestructive: true,
  keybindings: {},
  consoleActions: [],
  consoleAutoComplete: true,
  toolbarActions: [],
  showTableComments: true,
}

const snapshot = {
  config: { connections: [], trash: [], drivers: [], settings, visibleSchemas: {}, visibleRedisDbs: {} },
  drivers: [],
  env: {
    java: { available: false, source: 'missing' },
    dataDir: '',
    configPath: '',
    bridgeJar: '',
    bridgeBuilt: false,
    pluginVersion: '0.1.0',
    platform: 'win32',
  },
  prefetch: [],
  notices: [],
}

const callTool = vi.fn()

beforeEach(() => {
  callTool.mockReset()
  callTool.mockImplementation(async (_name: string, args: Record<string, unknown>) => {
    const path = String(args?.path ?? '')
    if (path === '/status') return { structuredContent: { ok: true, data: snapshot } }
    if (path === '/structure') return { structuredContent: { ok: true, data: { structures: { connections: {} } } } }
    if (path === '/schema/list') {
      return { structuredContent: { ok: true, data: { schemas: [], cached: false, fetchedAt: '' } } }
    }
    return { structuredContent: { ok: true, data: {} } }
  })
  window.zcode = {
    hostContext: { theme: 'light', locale: 'zh-CN', styles: { variables: { '--color-text-primary': '#111111' } } },
    callTool,
    subscribe: () => () => {},
  }
})

afterEach(() => {
  cleanup()
  delete window.zcode
  vi.clearAllMocks()
})

describe('ZCode database shell', () => {
  it('loads the panel through the ZCode view tool bridge', async () => {
    render(<ZCodeDatabaseRoot />)
    await waitFor(() => {
      expect(callTool).toHaveBeenCalledWith('api', { path: '/status', body: {} })
    })
    expect(screen.getByRole('tab', { name: /数据库/ }).getAttribute('aria-selected')).toBe('true')
    expect(document.querySelector('.dshdb-root')).not.toBeNull()
  })

  it('opens and closes an internal console tab', async () => {
    render(<ZCodeDatabaseRoot />)
    await waitFor(() => expect(callTool).toHaveBeenCalled())
    const newConsole = screen.getByTitle('新建 SQL 控制台')
    fireEvent.click(newConsole)
    const tabs = screen.getAllByRole('tab')
    expect(tabs).toHaveLength(2)
    expect(tabs[1]?.getAttribute('aria-selected')).toBe('true')
    const close = tabs[1]?.querySelector('.zdb-tab-close')
    expect(close).not.toBeNull()
    fireEvent.click(close as Element)
    await waitFor(() => expect(screen.getAllByRole('tab')).toHaveLength(1))
  })

  it('routes openTableTab into a table tab with navigation params', async () => {
    render(<ZCodeDatabaseRoot />)
    await waitFor(() => expect(callTool).toHaveBeenCalled())
    act(() => {
      openTableTab({ connectionId: 'c1', schema: 'shop', table: 'orders' })
    })
    await waitFor(() => {
      const tabs = screen.getAllByRole('tab')
      expect(tabs).toHaveLength(2)
      expect(tabs[1]?.textContent).toContain('orders')
    })
  })
})
