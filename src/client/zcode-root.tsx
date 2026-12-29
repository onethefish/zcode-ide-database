import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react'

import { App } from './App'
import { ConsoleTab } from './ConsoleTab'
import { TableTab } from './TableTab'
import { CloseIcon, DatabaseIcon, TableIcon, TerminalIcon } from './icons'
import { t, useLocale } from './i18n'
import {
  setConsoleTabOpener,
  setTableTabOpener,
  type ConsoleTabParams,
  type TableTabParams,
} from './tab-open'

type ShellTab =
  | { id: string; kind: 'database' }
  | { id: string; kind: 'table'; params: TableTabParams }
  | { id: string; kind: 'console'; params: ConsoleTabParams }

const DATABASE_TAB: ShellTab = { id: 'database', kind: 'database' }

function tabIcon(tab: ShellTab): ReactElement {
  if (tab.kind === 'table') return <TableIcon size={12} />
  if (tab.kind === 'console') return <TerminalIcon size={12} />
  return <DatabaseIcon size={13} />
}

function tabTitle(tab: ShellTab): string {
  if (tab.kind === 'table') return tab.params.table
  if (tab.kind === 'console') return t('查询控制台')
  return t('数据库')
}

function tabTooltip(tab: ShellTab): string {
  if (tab.kind === 'table') {
    return tab.params.schema === '' ? tab.params.table : `${tab.params.schema}.${tab.params.table}`
  }
  return tabTitle(tab)
}

function DatabasePane({ visible }: { visible: boolean }): ReactElement {
  const useTabInfo = useCallback(() => ({ tab: { visible } }), [visible])
  return <App useTabInfo={useTabInfo} />
}

function TablePane({ tab, visible }: { tab: Extract<ShellTab, { kind: 'table' }>; visible: boolean }): ReactElement {
  const useTabInfo = useCallback(
    () => ({ tab: { visible, navigation: { params: tab.params } } }),
    [tab.params, visible],
  )
  return <TableTab useTabInfo={useTabInfo} />
}

function ConsolePane({ tab, visible }: { tab: Extract<ShellTab, { kind: 'console' }>; visible: boolean }): ReactElement {
  const useTabInfo = useCallback(
    () => ({ tab: { visible, navigation: { params: tab.params } } }),
    [tab.params, visible],
  )
  return <ConsoleTab useTabInfo={useTabInfo} />
}

export function ZCodeDatabaseRoot(): ReactElement {
  useLocale()
  const [tabs, setTabs] = useState<ShellTab[]>([DATABASE_TAB])
  const [activeId, setActiveId] = useState(DATABASE_TAB.id)
  const seq = useRef(0)

  const addTab = useCallback(
    (tab: { kind: 'table'; params: TableTabParams } | { kind: 'console'; params: ConsoleTabParams }): void => {
    const id = `${tab.kind}-${++seq.current}`
    const next: ShellTab = { ...tab, id }
    setTabs((current) => [...current, next])
    setActiveId(id)
  }, [])

  useEffect(() => {
    setTableTabOpener((params) => addTab({ kind: 'table', params }))
    setConsoleTabOpener((params) => addTab({ kind: 'console', params }))
    return () => {
      setTableTabOpener(undefined)
      setConsoleTabOpener(undefined)
    }
  }, [addTab])

  const closeTab = useCallback((id: string): void => {
    setTabs((current) => {
      const index = current.findIndex((tab) => tab.id === id)
      if (index < 0 || current[index]?.kind === 'database') return current
      const next = current.filter((tab) => tab.id !== id)
      setActiveId((active) => {
        if (active !== id) return active
        const neighbor = next[Math.min(index, next.length - 1)] ?? DATABASE_TAB
        return neighbor.id
      })
      return next
    })
  }, [])

  return (
    <div className="zdb-shell">
      <div className="zdb-tabbar" role="tablist" aria-label={t('数据库')}>
        {tabs.map((tab) => {
          const selected = tab.id === activeId
          const title = tabTitle(tab)
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              className="zdb-tab"
              aria-selected={selected}
              title={tabTooltip(tab)}
              onClick={() => setActiveId(tab.id)}
            >
              {tabIcon(tab)}
              <span className="zdb-tab-label">{title}</span>
              {tab.kind === 'database' ? null : (
                <span
                  className="zdb-tab-close"
                  role="button"
                  tabIndex={-1}
                  aria-label={t('关闭标签页')}
                  title={t('关闭标签页')}
                  onClick={(event) => {
                    event.stopPropagation()
                    closeTab(tab.id)
                  }}
                >
                  <CloseIcon size={10} />
                </span>
              )}
            </button>
          )
        })}
        <span className="zdb-tabbar-spacer" />
        <button
          type="button"
          className="zdb-new-console"
          title={t('新建 SQL 控制台')}
          onClick={() => addTab({ kind: 'console', params: {} })}
        >
          <TerminalIcon size={12} />
          <span>{t('查询控制台')}</span>
        </button>
      </div>
      <div className="zdb-body">
        {tabs.map((tab) => {
          const visible = tab.id === activeId
          return (
            <div key={tab.id} className="zdb-pane" hidden={!visible}>
              {tab.kind === 'database' ? (
                <DatabasePane visible={visible} />
              ) : tab.kind === 'table' ? (
                <TablePane tab={tab} visible={visible} />
              ) : (
                <ConsolePane tab={tab} visible={visible} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

