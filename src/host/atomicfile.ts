import { renameSync, unlinkSync } from 'node:fs'

/**
 * Replace `target` with `temp`. On Windows another process (extension vs MCP
 * server) reading the file can briefly hold a handle, making rename fail with
 * EPERM/EBUSY/EACCES; retry with a short backoff before giving up.
 */
export function renameWithRetry(temp: string, target: string, attempts = 5): void {
  let lastError: unknown
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      renameSync(temp, target)
      return
    } catch (error) {
      lastError = error
      const code = (error as NodeJS.ErrnoException).code
      if (code !== 'EPERM' && code !== 'EBUSY' && code !== 'EACCES') break
      try {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10 * attempt)
      } catch {
        // SharedArrayBuffer unavailable: fall through to the next retry immediately
      }
    }
  }
  try {
    unlinkSync(temp)
  } catch {
    // the temp file may already be gone
  }
  throw lastError
}
