import { useSyncExternalStore } from 'react'
import {
  getLocale,
  getLocaleSnapshot,
  isSupportedLocale,
  resolveLocale,
  setLocale,
  subscribeLocale,
  t,
  type Locale,
} from '../shared/i18n'

export const LOCALE_STORAGE_KEY = 'zcode-ide-database:locale'

/** Minimal view of the ZCode page host needed for locale following. */
export interface HostLocaleService {
  hostContext?: { locale?: string } | null
  locale?: string | null
  subscribe?: (listener: () => void) => (() => void) | void
}

let hostLocaleService: HostLocaleService | undefined

function adoptHostLocale(): void {
  if (hostLocaleService === undefined) return
  const active = hostLocaleService.hostContext?.locale ?? hostLocaleService.locale
  if (typeof active === 'string' && active !== '') setLocale(resolveLocale(active))
}

/**
 * Follow ZCode's active locale instead of keeping a plugin-local preference.
 * The sandboxed view page receives locale through `window.zcode.hostContext`.
 * Safe to call once per activation; the returned disposer unsubscribes.
 */
export function bindHostLocale(service: HostLocaleService): () => void {
  if (!service) return () => {}
  hostLocaleService = service
  adoptHostLocale()
  const stop = service.subscribe?.(adoptHostLocale)
  return () => {
    if (hostLocaleService === service) hostLocaleService = undefined
    stop?.()
  }
}

/** Standalone fallback for tests and hosts without the DSH locale service. */
try {
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
  if (isSupportedLocale(stored)) setLocale(stored)
} catch {
  // Storage may be blocked; the in-memory default is still usable.
}

/** Subscribe a component to locale changes so its translated text re-renders. */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribeLocale, getLocale, getLocaleSnapshot)
}

/** Call this in any component that renders translated strings. */
export function useT(): typeof t {
  useLocale()
  return t
}

/** Change the panel language locally and remember it in the sandbox profile. */
export function changeLocale(locale: Locale): void {
  const resolved = resolveLocale(locale)
  setLocale(resolved)
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, resolved)
  } catch {
    // Best effort only.
  }
}

export { t, translateMessage, localizedRecord } from '../shared/i18n'
