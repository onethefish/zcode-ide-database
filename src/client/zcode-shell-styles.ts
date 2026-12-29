/**
 * Page-level styling for the ZCode extension view: maps the panel's existing
 * `--dsw-*` design tokens onto the MCP Apps theme variables ZCode injects into
 * the sandbox (`--color-*`, `--font-*`, `--border-radius-*`), and lays out the
 * single view with an internal tab bar above the database/table/console panes.
 */
export const ZCODE_TOKEN_CSS = `
:root {
  color-scheme: light dark;
  --dsw-alias-label-primary: var(--color-text-primary, #404040);
  --dsw-alias-label-secondary: var(--color-text-secondary, #737373);
  --dsw-alias-label-tertiary: var(--color-text-tertiary, #a3a3a3);
  --dsw-alias-label-dimmed: var(--color-text-disabled, #a3a3a3);
  --dsw-alias-label-on-primary: var(--color-text-inverse, #fafafa);
  --dsw-alias-bg-base: var(--color-background-primary, #ffffff);
  --dsw-alias-bg-layer-1: var(--color-background-primary, #ffffff);
  --dsw-alias-bg-layer-2: var(--color-background-secondary, #f5f5f5);
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.32);
  --dsw-alias-border-l1: var(--color-border-primary, rgba(10, 10, 10, 0.1));
  --dsw-alias-border-l2: var(--color-border-secondary, rgba(10, 10, 10, 0.2));
  --dsw-alias-border-l3: var(--color-border-tertiary, rgba(10, 10, 10, 0.1));
  --dsw-alias-interactive-bg-hover: var(--color-background-ghost, rgba(128, 128, 128, 0.12));
  --dsw-alias-interactive-bg-active: var(--color-background-tertiary, rgba(128, 128, 128, 0.2));
  --dsw-alias-brand-primary: var(--color-text-info, #2563eb);
  --dsw-alias-state-business-primary: var(--color-text-info, #2563eb);
  --dsw-alias-state-business-secondary: color-mix(in srgb, var(--color-text-info, #2563eb) 65%, var(--color-text-primary, #404040));
  --dsw-alias-state-error-primary: var(--color-text-danger, #dc2626);
  --dsw-alias-state-warn-primary: var(--color-text-warning, #ca8a04);
  --dsw-alias-state-success-primary: var(--color-text-success, #16a34a);
  --dsw-alias-state-idle-primary: var(--color-text-tertiary, #a3a3a3);
  --dsw-alias-button-primary-fill: var(--color-text-info, #2563eb);
  --dsw-alias-button-primary-hover: color-mix(in srgb, var(--color-text-info, #2563eb) 86%, #000000);
  --dsw-alias-button-primary-label: var(--color-text-inverse, #ffffff);
  --dsw-alias-focus-ring-color: var(--color-ring-primary, #2563eb);
  --dsw-alias-shadow-md: var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1));
  --dsw-elevation-soft: var(--shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.05));
  --dsw-elevation-prominent: var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1));
  --dsw-elevation-panel: var(--shadow-lg, 0 10px 15px -3px rgba(0, 0, 0, 0.1));
  --dsw-radius-xs: var(--border-radius-xs, 2px);
  --dsw-radius-sm: var(--border-radius-sm, 4px);
  --dsw-radius-md: var(--border-radius-md, 6px);
  --dsw-radius-lg: var(--border-radius-lg, 8px);
  --dsw-font-family: var(--font-sans, system-ui, -apple-system, "Segoe UI", sans-serif);
  --ds-font-family-code: var(--font-mono, ui-monospace, "SF Mono", Menlo, Consolas, monospace);
  --ds-radius-sm: var(--border-radius-sm, 4px);
  --vscode-focusBorder: var(--color-ring-primary, #2563eb);
}
`

export const ZCODE_SHELL_CSS = `
html, body, #root { height: 100%; margin: 0; }
body {
  overflow: hidden;
  background: var(--color-background-primary, #ffffff);
  color: var(--color-text-primary, #404040);
  font-family: var(--font-sans, system-ui, -apple-system, "Segoe UI", sans-serif);
}
.zdb-shell {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background: var(--color-background-primary, #ffffff);
  color: var(--color-text-primary, #404040);
}
.zdb-tabbar {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
  height: 32px;
  padding: 0 6px;
  overflow-x: auto;
  border-bottom: 1px solid var(--color-border-primary, rgba(10, 10, 10, 0.1));
  background: var(--color-background-secondary, #f5f5f5);
  font-size: 12px;
  scrollbar-width: none;
}
.zdb-tabbar::-webkit-scrollbar { display: none; }
.zdb-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 24px;
  max-width: 220px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--border-radius-sm, 4px);
  background: transparent;
  color: var(--color-text-secondary, #737373);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
}
.zdb-tab:hover { background: var(--color-background-ghost, rgba(128, 128, 128, 0.12)); color: var(--color-text-primary, #404040); }
.zdb-tab[aria-selected='true'] {
  background: var(--color-background-primary, #ffffff);
  color: var(--color-text-primary, #404040);
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.05));
  font-weight: 500;
}
.zdb-tab-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.zdb-tab-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-right: -2px;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.zdb-tab-close:hover { background: var(--color-background-ghost, rgba(128, 128, 128, 0.2)); }
.zdb-tabbar-spacer { flex: 1 1 auto; }
.zdb-new-console {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 24px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--border-radius-sm, 4px);
  background: transparent;
  color: var(--color-text-secondary, #737373);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
}
.zdb-new-console:hover { background: var(--color-background-ghost, rgba(128, 128, 128, 0.12)); color: var(--color-text-primary, #404040); }
.zdb-body { position: relative; flex: 1 1 auto; min-height: 0; }
.zdb-pane { position: absolute; inset: 0; display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
.zdb-pane[hidden] { display: none; }
.zdb-boot {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--color-text-secondary, #737373);
  font-size: 12px;
}
`

export function injectZCodeStyles(): () => void {
  if (typeof document === 'undefined') return () => {}
  const id = 'zcode-ide-database/shell'
  let element = document.getElementById(id) as HTMLStyleElement | null
  if (!element) {
    element = document.createElement('style')
    element.id = id
    document.head.appendChild(element)
  }
  element.textContent = `${ZCODE_TOKEN_CSS}\n${ZCODE_SHELL_CSS}`
  return () => {
    element?.remove()
  }
}
