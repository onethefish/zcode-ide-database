/**
 * Minimal view of the ZCode MCP App page bridge (`window.zcode`) used by the
 * database panel. The extension view sandbox injects this global; it is absent
 * in plain browsers and jsdom tests, where the panel shows an unavailable
 * state instead of crashing.
 */

export interface ZCodeToolResult {
  structuredContent?: unknown
  content?: Array<{ type?: string; text?: string }>
  isError?: boolean
}

export interface ZCodeHostContext {
  theme?: string
  locale?: string
  styles?: { variables?: Record<string, string> }
  [key: string]: unknown
}

export interface ZCodeHost {
  ready?: () => Promise<void>
  subscribe?: (listener: () => void) => (() => void) | void
  readonly hostContext?: ZCodeHostContext | null
  readonly theme?: string | null
  readonly locale?: string | null
  callTool?: (name: string, args?: Record<string, unknown>) => Promise<ZCodeToolResult>
  readResource?: (uri: string) => Promise<unknown>
  onResourceUpdated?: (listener: (uri: string) => void) => (() => void) | void
}

declare global {
  interface Window {
    zcode?: ZCodeHost
  }
}

export function getZCodeHost(): ZCodeHost | undefined {
  if (typeof window === 'undefined') return undefined
  return window.zcode
}

/** Mirror the host's theme tokens and light/dark marker onto the document. */
export function applyHostContext(host: ZCodeHost | undefined = getZCodeHost()): void {
  if (typeof document === 'undefined' || host === undefined) return
  const context = host.hostContext
  const theme = context?.theme ?? host.theme
  if (typeof theme === 'string' && theme !== '') {
    document.documentElement.dataset.theme = theme
    if (document.body !== null) document.body.dataset.theme = theme
  }
  const variables = context?.styles?.variables
  if (variables !== null && typeof variables === 'object') {
    for (const [name, value] of Object.entries(variables)) {
      if (typeof value === 'string' && name.startsWith('--')) {
        document.documentElement.style.setProperty(name, value)
      }
    }
  }
}

/** Current host locale when available. */
export function hostLocale(host: ZCodeHost | undefined = getZCodeHost()): string | undefined {
  const value = host?.hostContext?.locale ?? host?.locale
  return typeof value === 'string' && value !== '' ? value : undefined
}
