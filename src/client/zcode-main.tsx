import { createRoot } from 'react-dom/client'

import { bindHostLocale } from './i18n'
import { injectStyles } from './styles'
import { ZCodeDatabaseRoot } from './zcode-root'
import { applyHostContext, getZCodeHost } from './zcode-host'
import { injectZCodeStyles } from './zcode-shell-styles'

const host = getZCodeHost()
applyHostContext(host)
if (host !== undefined) bindHostLocale(host)
injectZCodeStyles()
injectStyles()
if (host?.subscribe !== undefined) {
  host.subscribe(() => {
    applyHostContext(host)
  })
}
if (host?.ready !== undefined) {
  void host.ready().then(
    () => {
      applyHostContext(host)
    },
    () => undefined,
  )
}

const container = document.getElementById('root')
if (container !== null) {
  createRoot(container).render(<ZCodeDatabaseRoot />)
}
