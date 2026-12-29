import { createHash } from 'node:crypto'
import { closeSync, existsSync, openSync, readFileSync, readSync, readdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { isAbsolute, join, relative, resolve, sep } from 'node:path'

import { jarRelativePath } from '../shared/presets.js'
import type { JarRef, MavenLocalRepoStatus } from '../shared/types.js'

const MIN_JAR_BYTES = 1024
const MAX_JAR_BYTES = 256 * 1024 * 1024
const MAX_SHA_BYTES = 1024 * 1024
const JAR_PART_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/
const PART_MAX = { group: 200, artifact: 200, version: 100, classifier: 100 } as const

function isDirectory(path: string): boolean {
  try {
    return statSync(path).isDirectory()
  } catch {
    return false
  }
}

function validPart(value: string | undefined, max: number): value is string {
  return typeof value === 'string' && value.length <= max && JAR_PART_PATTERN.test(value)
}

function expandHome(raw: string, home: string): string {
  if (raw === '~') return home
  if (raw.startsWith('~/') || raw.startsWith('~\\')) return join(home, raw.slice(2))
  return raw
}

function resolveHomePath(raw: string, home: string): string {
  const expanded = expandHome(raw, home)
  return isAbsolute(expanded) ? resolve(expanded) : resolve(home, expanded)
}

/** Read `<localRepository>` from ~/.m2/settings.xml; comments are ignored. */
function readSettingsXmlRepo(home: string): string | undefined {
  let xml: string
  try {
    xml = readFileSync(join(home, '.m2', 'settings.xml'), 'utf8')
  } catch {
    return undefined
  }
  const withoutComments = xml.replace(/<!--[\s\S]*?-->/g, '')
  const match = /<localRepository>\s*([\s\S]*?)\s*<\/localRepository>/.exec(withoutComments)
  const raw = (match?.[1] ?? '').trim()
  if (raw === '') return undefined
  const expanded = raw
    .replace(/\$\{user\.home\}/g, home)
    .replace(/\$\{env\.([^}]+)\}/g, (_whole, name: string) => process.env[name] ?? '')
    .trim()
  if (expanded === '') return undefined
  return resolveHomePath(expanded, home)
}

/** Resolve the effective local Maven repository and detect the Gradle module cache. */
export function resolveMavenLocalRepo(
  settings: { mavenLocalRepo?: string },
  home: string = homedir(),
): MavenLocalRepoStatus {
  const custom = settings.mavenLocalRepo?.trim() ?? ''
  let path: string
  let source: MavenLocalRepoStatus['source']
  if (custom !== '') {
    path = resolveHomePath(custom, home)
    source = 'setting'
  } else {
    const fromXml = readSettingsXmlRepo(home)
    if (fromXml !== undefined) {
      path = fromXml
      source = 'settings-xml'
    } else {
      path = resolve(home, '.m2', 'repository')
      source = 'default'
    }
  }
  const gradleCache = resolve(home, '.gradle', 'caches', 'modules-2', 'files-2.1')
  return {
    path,
    source,
    exists: isDirectory(path),
    ...(isDirectory(gradleCache) ? { gradleCache } : {}),
  }
}

/** Parse `group:artifact:version[:classifier]` into a validated JarRef. */
export function parseJarCoordinates(text: string): JarRef | undefined {
  const parts = text.trim().split(':')
  if (parts.length !== 3 && parts.length !== 4) return undefined
  const [group, artifact, version, classifier] = parts
  if (!validPart(group, PART_MAX.group) || !validPart(artifact, PART_MAX.artifact) || !validPart(version, PART_MAX.version)) {
    return undefined
  }
  if (classifier !== undefined && !validPart(classifier, PART_MAX.classifier)) return undefined
  return {
    group,
    artifact,
    version,
    ...(classifier === undefined ? {} : { classifier }),
  }
}

/** Read at most `maxBytes` from the start of a file. */
function readPrefix(file: string, maxBytes: number): Buffer | undefined {
  let fd: number | undefined
  try {
    fd = openSync(file, 'r')
    const buffer = Buffer.alloc(maxBytes)
    const read = readSync(fd, buffer, 0, maxBytes, 0)
    return buffer.subarray(0, Math.max(0, read))
  } catch {
    return undefined
  } finally {
    if (fd !== undefined) closeSync(fd)
  }
}

function sha1OfFile(file: string): string | undefined {
  let fd: number | undefined
  try {
    fd = openSync(file, 'r')
    const hash = createHash('sha1')
    const buffer = Buffer.allocUnsafe(64 * 1024)
    for (;;) {
      const read = readSync(fd, buffer, 0, buffer.length, null)
      if (read <= 0) break
      hash.update(buffer.subarray(0, read))
    }
    return hash.digest('hex')
  } catch {
    return undefined
  } finally {
    if (fd !== undefined) closeSync(fd)
  }
}

/** Size of a valid local jar, or undefined when it is missing or fails validation. */
function validateLocalJar(file: string): number | undefined {
  let stat
  try {
    stat = statSync(file)
  } catch {
    return undefined
  }
  if (!stat.isFile() || stat.size < MIN_JAR_BYTES || stat.size > MAX_JAR_BYTES) return undefined
  const head = readPrefix(file, 2)
  if (head === undefined || head.length < 2 || head[0] !== 0x50 || head[1] !== 0x4b) return undefined
  const shaFile = `${file}.sha1`
  if (existsSync(shaFile)) {
    const text = readPrefix(shaFile, MAX_SHA_BYTES)?.toString('utf8')
    if (text === undefined) return undefined
    const match = /[a-fA-F0-9]{40}/.exec(text)
    if (match !== null) {
      const actual = sha1OfFile(file)
      if (actual === undefined || actual !== match[0].toLowerCase()) return undefined
    }
  }
  return stat.size
}

/** True when `target` resolves inside `root` (both paths are pre-resolved). */
function isInside(root: string, target: string): boolean {
  const rel = relative(resolve(root), resolve(target))
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel)
}

export interface LocalJarLookup {
  path: string
  source: 'local-maven' | 'local-gradle'
  sizeBytes: number
}

/**
 * Look up a jar in the local Maven repository first, then in the Gradle
 * module cache. Returns only jars that pass validation.
 */
export function findLocalJar(jar: JarRef, repo: MavenLocalRepoStatus): LocalJarLookup | undefined {
  if (!validPart(jar.group, PART_MAX.group) || !validPart(jar.artifact, PART_MAX.artifact) || !validPart(jar.version, PART_MAX.version)) {
    return undefined
  }
  if (jar.classifier !== undefined && !validPart(jar.classifier, PART_MAX.classifier)) return undefined

  const mavenPath = join(repo.path, ...jarRelativePath(jar).split('/'))
  if (isInside(repo.path, mavenPath)) {
    const sizeBytes = validateLocalJar(mavenPath)
    if (sizeBytes !== undefined) return { path: mavenPath, source: 'local-maven', sizeBytes }
  }

  if (repo.gradleCache !== undefined && repo.gradleCache !== '') {
    const base = join(repo.gradleCache, jar.group, jar.artifact, jar.version)
    if (isInside(repo.gradleCache, base)) {
      let hashes: string[] = []
      try {
        hashes = readdirSync(base, { withFileTypes: true })
          .filter((entry) => entry.isDirectory())
          .map((entry) => entry.name)
          .sort()
      } catch {
        hashes = []
      }
      const classifier = jar.classifier === undefined ? '' : `-${jar.classifier}`
      const fileName = `${jar.artifact}-${jar.version}${classifier}.jar`
      for (const hash of hashes) {
        const candidate = join(base, hash, fileName)
        if (!isInside(repo.gradleCache, candidate)) continue
        const sizeBytes = validateLocalJar(candidate)
        if (sizeBytes !== undefined) return { path: candidate, source: 'local-gradle', sizeBytes }
      }
    }
  }
  return undefined
}
