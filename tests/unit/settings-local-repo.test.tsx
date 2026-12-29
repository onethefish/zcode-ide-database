// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SettingsView } from '../../src/client/views/SettingsView.tsx'

const noop = () => {}

function makeSettings(overrides: Record<string, unknown> = {}) {
  return {
    maxRows: 200,
    queryTimeoutSec: 30,
    connectTimeoutSec: 10,
    javaPath: '',
    mavenMirror: 'central',
    mavenLocalRepo: '',
    mavenLocalSearch: true,
    allowAgentWrites: false,
    redisScanCount: 200,
    confirmDestructive: false,
    keybindings: {},
    ...overrides,
  }
}

function env(overrides: Record<string, unknown> = {}) {
  return {
    java: { available: true, source: 'PATH', version: '21.0.5', major: 21, candidates: [] },
    dataDir: 'C:\\data',
    configPath: 'C:\\data\\config.json',
    bridgeJar: 'C:\\data\\bridge.jar',
    bridgeBuilt: true,
    pluginVersion: '0.1.0',
    platform: 'win32',
    mavenLocalRepo: {
      path: 'C:\\Users\\me\\.m2\\repository',
      source: 'settings-xml',
      exists: true,
      gradleCache: 'C:\\Users\\me\\.gradle\\caches\\modules-2',
    },
    ...overrides,
  }
}

const mysqlDriver = {
  id: 'mysql',
  name: 'MySQL',
  preset: 'mysql',
  dialect: 'mysql',
  driverClass: 'com.mysql.cj.jdbc.Driver',
  urlTemplate: 'jdbc:mysql://{{host}}:{{port}}/{{database}}',
  needsJava: true,
  allJarsPresent: false,
  jars: [
    {
      group: 'com.mysql',
      artifact: 'mysql-connector-j',
      version: '8.4.0',
      coordinates: 'com.mysql:mysql-connector-j:8.4.0',
      downloaded: false,
      file: 'mysql-connector-j-8.4.0.jar',
      source: 'local-maven' as const,
      localPath: 'C:\\Users\\me\\.m2\\repository\\com\\mysql\\mysql-connector-j\\8.4.0\\mysql-connector-j-8.4.0.jar',
      localSizeBytes: 2500000,
    },
  ],
}

function view(overrides: Record<string, unknown> = {}) {
  return render(
    <SettingsView
      settings={makeSettings() as never}
      env={env() as never}
      drivers={[mysqlDriver as never]}
      saving={false}
      downloading=""
      downloadingJava={false}
      onSave={noop}
      onRefresh={noop}
      onDownload={noop}
      onDownloadJava={noop}
      onAddCustomDriver={noop}
      onEditCustomDriver={noop}
      onDeleteCustomDriver={noop}
      {...overrides}
    />,
  )
}

afterEach(() => cleanup())

describe('settings local Maven repository', () => {
  it('shows the local repository settings, detected path and locally available driver', () => {
    const html = document.body
    view()
    const text = html.textContent ?? ''
    expect(text).toContain('本地 Maven 仓库')
    expect(text).toContain('留空时自动检测 ~/.m2/settings.xml 或 ~/.m2/repository')
    expect(text).toContain('已检测到：C:\\Users\\me\\.m2\\repository')
    expect(text).toContain('~/.m2/settings.xml')
    expect(text).toContain('Gradle 缓存')
    expect(text).toContain('自动从本地 Maven / Gradle 仓库检索驱动（优先于在线下载）')
    expect(text).toContain('检索本地仓库')
    expect(text).toContain('本地仓库：C:\\Users\\me\\.m2\\repository')
    expect(text).toContain('Gradle 缓存就绪')
    expect(text).toContain('本地仓库可用')
    expect(text).toContain('从本地导入')
  })

  it('tolerates a missing mavenLocalRepo setting and env status', () => {
    view({
      settings: { ...makeSettings(), mavenLocalRepo: undefined, mavenLocalSearch: undefined },
      env: env({ mavenLocalRepo: undefined }),
    })
    const text = document.body.textContent ?? ''
    expect(text).toContain('本地 Maven 仓库')
    expect(text).not.toContain('已检测到：')
    expect(text).not.toContain('本地仓库：')
  })

  it('reports a missing local repository', () => {
    view({
      env: env({
        mavenLocalRepo: { path: 'C:\\missing\\.m2\\repository', source: 'default', exists: false },
      }),
    })
    const text = document.body.textContent ?? ''
    expect(text).toContain('未找到本地 Maven 仓库：C:\\missing\\.m2\\repository')
    expect(text).toContain('未检测到本地仓库：C:\\missing\\.m2\\repository')
    expect(text).not.toContain('Gradle 缓存就绪')
  })

  it('calls onSearchLocal from the preset drivers panel action', () => {
    const onSearchLocal = vi.fn()
    view({ onSearchLocal })
    fireEvent.click(screen.getByRole('button', { name: '检索本地仓库' }))
    expect(onSearchLocal).toHaveBeenCalledTimes(1)
  })

  it('disables the local search action while searching', () => {
    view({ searchingLocal: true, onSearchLocal: vi.fn() })
    const button = screen.getByRole('button', { name: '检索本地仓库' })
    expect(button.hasAttribute('disabled')).toBe(true)
  })

  it('saves the mavenLocalSearch switch, treating undefined as enabled', () => {
    let saved: unknown = null
    view({
      settings: { ...makeSettings(), mavenLocalSearch: undefined },
      onSave: (settings: unknown) => {
        saved = settings
      },
    })
    fireEvent.click(screen.getByRole('button', { name: '查询与安全' }))
    const panel = screen.getByRole('button', { name: '查询与安全' }).closest('.dshdb-panel') as HTMLElement
    const toggle = within(panel).getByRole('switch', {
      name: '自动从本地 Maven / Gradle 仓库检索驱动（优先于在线下载）',
    })
    expect(toggle.getAttribute('aria-checked')).toBe('true')
    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-checked')).toBe('false')
    fireEvent.click(within(panel).getByRole('button', { name: '保存' }))
    expect((saved as { mavenLocalSearch?: boolean }).mavenLocalSearch).toBe(false)
  })
})
