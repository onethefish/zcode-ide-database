import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ConfigStore } from '../../lib/host/config.js'
import { DriverManager } from '../../lib/host/drivers.js'
import { findLocalJar, parseJarCoordinates, resolveMavenLocalRepo } from '../../lib/host/mavenlocal.js'
import { invokeRoute } from '../../lib/host/runtime.js'
import { SecretStore } from '../../lib/host/secrets.js'

const dirs = []

afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true })
  vi.unstubAllGlobals()
})

function tempDir(prefix = 'dshdb-maven-') {
  const dir = mkdtempSync(join(tmpdir(), prefix))
  dirs.push(dir)
  return dir
}

function fakeJar(size = 2048, fill = 'a') {
  const buffer = Buffer.alloc(size, fill)
  buffer[0] = 0x50
  buffer[1] = 0x4b
  return buffer
}

function writeJar(file, size = 2048, fill = 'a') {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, fakeJar(size, fill))
  return file
}

function sha1Of(file) {
  return createHash('sha1').update(readFileSync(file)).digest('hex')
}

const mysqlJar = { group: 'com.mysql', artifact: 'mysql-connector-j', version: '8.4.0' }

function mavenJarPath(home, jar) {
  return join(
    home,
    '.m2',
    'repository',
    ...jar.group.split('.'),
    jar.artifact,
    jar.version,
    `${jar.artifact}-${jar.version}${jar.classifier === undefined ? '' : `-${jar.classifier}`}.jar`,
  )
}

function manager(options = {}) {
  const dir = tempDir()
  const home = options.home ?? join(dir, 'home')
  const dataDir = join(dir, 'data')
  mkdirSync(home, { recursive: true })
  mkdirSync(join(dataDir, 'drivers'), { recursive: true })
  const secrets = new SecretStore(join(dataDir, 'secrets.json'))
  const config = new ConfigStore(join(dataDir, 'connections.json'), secrets)
  config.load()
  const paths = {
    root: dir,
    dataDir,
    configFile: join(dataDir, 'connections.json'),
    secretsFile: join(dataDir, 'secrets.json'),
    structureFile: join(dataDir, 'structure.json'),
    driversDir: join(dataDir, 'drivers'),
    jreDir: join(dataDir, 'jre'),
    bridgeJar: join(dir, 'bridge.jar'),
    version: 'test',
  }
  const logs = []
  const drivers = new DriverManager(paths, config, (message) => logs.push(message), home)
  return { dir, home, dataDir, paths, config, drivers, logs }
}

describe('resolveMavenLocalRepo', () => {
  it('falls back to ~/.m2/repository by default', () => {
    const home = tempDir()
    const status = resolveMavenLocalRepo({}, home)
    expect(status.path).toBe(resolve(home, '.m2', 'repository'))
    expect(status.source).toBe('default')
    expect(status.exists).toBe(false)
    expect(status.gradleCache).toBeUndefined()
  })

  it('reads <localRepository> from settings.xml and ignores XML comments', () => {
    const home = tempDir()
    mkdirSync(join(home, '.m2'), { recursive: true })
    writeFileSync(
      join(home, '.m2', 'settings.xml'),
      '<settings><!-- <localRepository>/commented-out</localRepository> --><localRepository>${user.home}/custom-m2</localRepository></settings>',
    )
    mkdirSync(join(home, 'custom-m2'), { recursive: true })
    const gradleCache = join(home, '.gradle', 'caches', 'modules-2', 'files-2.1')
    mkdirSync(gradleCache, { recursive: true })

    const status = resolveMavenLocalRepo({}, home)

    expect(status).toMatchObject({
      path: resolve(home, 'custom-m2'),
      source: 'settings-xml',
      exists: true,
      gradleCache: resolve(gradleCache),
    })
  })

  it('expands ${env.NAME} and relative paths in settings.xml', () => {
    const home = tempDir()
    const envBase = join(home, 'env-repo')
    process.env.ZDB_TEST_M2_REPO = envBase
    try {
      mkdirSync(join(home, '.m2'), { recursive: true })
      writeFileSync(
        join(home, '.m2', 'settings.xml'),
        '<settings><localRepository>${env.ZDB_TEST_M2_REPO}</localRepository></settings>',
      )
      expect(resolveMavenLocalRepo({}, home)).toMatchObject({
        path: resolve(envBase),
        source: 'settings-xml',
      })
    } finally {
      delete process.env.ZDB_TEST_M2_REPO
    }

    const home2 = tempDir()
    mkdirSync(join(home2, '.m2'), { recursive: true })
    writeFileSync(
      join(home2, '.m2', 'settings.xml'),
      '<settings><localRepository>relative-repo</localRepository></settings>',
    )
    expect(resolveMavenLocalRepo({}, home2)).toMatchObject({
      path: resolve(home2, 'relative-repo'),
      source: 'settings-xml',
    })
  })

  it('lets settings.mavenLocalRepo win and expands ~', () => {
    const home = tempDir()
    mkdirSync(join(home, '.m2'), { recursive: true })
    writeFileSync(
      join(home, '.m2', 'settings.xml'),
      '<settings><localRepository>/ignored</localRepository></settings>',
    )
    const status = resolveMavenLocalRepo({ mavenLocalRepo: '  ~/my-repo  ' }, home)
    expect(status).toMatchObject({ path: resolve(home, 'my-repo'), source: 'setting', exists: false })

    expect(resolveMavenLocalRepo({ mavenLocalRepo: 'relative/m2' }, home)).toMatchObject({
      path: resolve(home, 'relative/m2'),
      source: 'setting',
    })
  })
})

describe('parseJarCoordinates', () => {
  it('parses group:artifact:version[:classifier]', () => {
    expect(parseJarCoordinates('com.mysql:mysql-connector-j:8.4.0')).toEqual({
      group: 'com.mysql',
      artifact: 'mysql-connector-j',
      version: '8.4.0',
    })
    expect(parseJarCoordinates('com.microsoft.sqlserver:mssql-jdbc:9.4.1.jre8:jre8')).toEqual({
      group: 'com.microsoft.sqlserver',
      artifact: 'mssql-jdbc',
      version: '9.4.1.jre8',
      classifier: 'jre8',
    })
  })

  it('rejects malformed coordinates', () => {
    for (const text of [
      '',
      'only:two',
      'a:b:c:d:e',
      '../x:artifact:1.0',
      'com.example:art/:1.0',
      'com.example:artifact:',
      'com.example:artifact:1.0:',
      `${'g'.repeat(201)}:artifact:1.0`,
      'com.example:artifact:1.0:cls/evil',
    ]) {
      expect(parseJarCoordinates(text)).toBeUndefined()
    }
  })
})

describe('findLocalJar', () => {
  it('finds a valid jar in the local Maven repository', () => {
    const home = tempDir()
    const file = writeJar(mavenJarPath(home, mysqlJar))
    const repo = resolveMavenLocalRepo({}, home)

    const match = findLocalJar(mysqlJar, repo)

    expect(match).toEqual({ path: file, source: 'local-maven', sizeBytes: 2048 })
  })

  it('rejects a jar that is too small, not a zip or fails its sha1 sidecar', () => {
    const home = tempDir()
    const file = mavenJarPath(home, mysqlJar)
    const repo = resolveMavenLocalRepo({}, home)

    writeJar(file, 512)
    expect(findLocalJar(mysqlJar, repo)).toBeUndefined()

    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, Buffer.alloc(2048, 'x'))
    expect(findLocalJar(mysqlJar, repo)).toBeUndefined()

    writeFileSync(file, fakeJar())
    writeFileSync(`${file}.sha1`, `${sha1Of(file)}  mysql-connector-j-8.4.0.jar\n`)
    expect(findLocalJar(mysqlJar, repo)).toMatchObject({ path: file, source: 'local-maven' })

    writeFileSync(`${file}.sha1`, `${'0'.repeat(40)}  mysql-connector-j-8.4.0.jar\n`)
    expect(findLocalJar(mysqlJar, repo)).toBeUndefined()
  })

  it('finds a jar in the Gradle module cache and honours classifiers', () => {
    const home = tempDir()
    const gradleBase = join(home, '.gradle', 'caches', 'modules-2', 'files-2.1', 'com.example', 'widget', '2.0')
    const badHash = join(gradleBase, 'aaa', 'widget-2.0-tests.jar')
    writeJar(badHash, 512)
    const goodHash = join(gradleBase, 'zzz', 'widget-2.0-tests.jar')
    writeJar(goodHash, 4096)
    const repo = resolveMavenLocalRepo({}, home)
    const jar = { group: 'com.example', artifact: 'widget', version: '2.0', classifier: 'tests' }

    const match = findLocalJar(jar, repo)

    expect(match).toEqual({ path: goodHash, source: 'local-gradle', sizeBytes: 4096 })
  })

  it('prefers the Maven repository over the Gradle cache', () => {
    const home = tempDir()
    const mavenFile = writeJar(mavenJarPath(home, mysqlJar))
    writeJar(join(home, '.gradle', 'caches', 'modules-2', 'files-2.1', 'com.mysql', 'mysql-connector-j', '8.4.0', 'h1', 'mysql-connector-j-8.4.0.jar'))
    const match = findLocalJar(mysqlJar, resolveMavenLocalRepo({}, home))
    expect(match).toMatchObject({ path: mavenFile, source: 'local-maven' })
  })

  it('ignores paths outside the repository root', () => {
    const home = tempDir()
    const repo = resolveMavenLocalRepo({}, home)
    expect(findLocalJar({ group: '../evil', artifact: 'x', version: '1.0' }, repo)).toBeUndefined()
  })
})

describe('DriverManager local Maven search', () => {
  it('reports local hits in statuses() and respects mavenLocalSearch', () => {
    const dir = tempDir()
    const home = join(dir, 'home')
    const localFile = writeJar(mavenJarPath(home, mysqlJar), 3072)
    const { drivers, config } = manager({ home })

    const mysql = drivers.statuses().find((driver) => driver.id === 'mysql')
    const jar = mysql.jars[0]
    expect(jar).toMatchObject({
      coordinates: 'com.mysql:mysql-connector-j:8.4.0',
      downloaded: false,
      source: 'local-maven',
      localPath: localFile,
      localSizeBytes: 3072,
    })
    expect(jar.file).toContain('mysql')

    config.updateSettings({ mavenLocalSearch: false })
    const hidden = drivers.statuses().find((driver) => driver.id === 'mysql').jars[0]
    expect(hidden.source).toBe('missing')
    expect(hidden.localPath).toBeUndefined()
    expect(hidden.downloaded).toBe(false)
  })

  it('imports a local jar during download() without touching the network', async () => {
    const dir = tempDir()
    const home = join(dir, 'home')
    const localFile = writeJar(mavenJarPath(home, mysqlJar), 4096, 'b')
    const { drivers, paths, logs } = manager({ home })
    const fetchSpy = vi.fn(() => {
      throw new Error('network disabled')
    })
    vi.stubGlobal('fetch', fetchSpy)

    const status = await drivers.download(mysqlJar)

    expect(fetchSpy).not.toHaveBeenCalled()
    expect(status).toMatchObject({ downloaded: true, source: 'cache', sizeBytes: 4096 })
    expect(readFileSync(status.file).equals(readFileSync(localFile))).toBe(true)
    expect(readFileSync(localFile).equals(fakeJar(4096, 'b'))).toBe(true)
    expect(logs.some((line) => line.includes('imported com.mysql:mysql-connector-j:8.4.0'))).toBe(true)
  })

  it('importLocalJar imports on demand, honours force and returns cached status', async () => {
    const dir = tempDir()
    const home = join(dir, 'home')
    const localFile = writeJar(mavenJarPath(home, mysqlJar))
    const { drivers, paths } = manager({ home })

    const imported = await drivers.importLocalJar(mysqlJar)
    expect(imported).toMatchObject({ downloaded: true, source: 'cache' })
    expect(imported.file.startsWith(paths.driversDir)).toBe(true)
    expect(readFileSync(imported.file).equals(readFileSync(localFile))).toBe(true)

    const cached = await drivers.importLocalJar(mysqlJar)
    expect(cached.downloaded).toBe(true)

    const unknown = await drivers.importLocalJar({ group: 'com.example', artifact: 'absent', version: '1.0' })
    expect(unknown).toBeUndefined()

    const second = manager({ home: join(tempDir(), 'home2') })
    const local2 = writeJar(mavenJarPath(second.home, mysqlJar))
    second.config.updateSettings({ mavenLocalSearch: false })
    expect(await second.drivers.importLocalJar(mysqlJar)).toBeUndefined()
    const forced = await second.drivers.importLocalJar(mysqlJar, true)
    expect(forced).toMatchObject({ downloaded: true, source: 'cache' })
    expect(readFileSync(forced.file).equals(readFileSync(local2))).toBe(true)
  })

  it('searchLocalJars supports forced searches and dedupes importLocalJars', async () => {
    const home = join(tempDir(), 'home')
    const localFile = writeJar(mavenJarPath(home, mysqlJar))
    const { drivers, config } = manager({ home })
    config.updateSettings({ mavenLocalSearch: false })

    const forced = drivers.searchLocalJars([mysqlJar], true)
    expect(forced.matches[0]).toMatchObject({
      coordinates: 'com.mysql:mysql-connector-j:8.4.0',
      found: true,
      path: localFile,
      source: 'local-maven',
      sizeBytes: 2048,
    })
    expect(drivers.searchLocalJars([mysqlJar], false).matches[0]).toEqual({
      coordinates: 'com.mysql:mysql-connector-j:8.4.0',
      found: false,
    })

    const yes = drivers.searchLocalJars([mysqlJar])
    expect(yes.repo.source).toBe('default')
    expect(yes.matches[0].found).toBe(true)

    const results = await drivers.importLocalJars([mysqlJar, mysqlJar], true)
    expect(results).toHaveLength(1)
    expect(results[0]).toMatchObject({ path: localFile, source: 'local-maven' })
    expect(results[0].jar.downloaded).toBe(true)
  })

  it('ensureLocalJars imports missing jars but never replaces cached state', async () => {
    const home = join(tempDir(), 'home')
    writeJar(mavenJarPath(home, mysqlJar))
    const { drivers, config } = manager({ home })

    const driver = drivers.resolveDriver('mysql')
    expect(driver.jars[0].downloaded).toBe(false)
    await drivers.ensureLocalJars(driver)
    expect(driver.jars[0].downloaded).toBe(true)
    expect(driver.jars[0].source).toBe('cache')

    const otherHome = join(tempDir(), 'home2')
    writeJar(mavenJarPath(otherHome, mysqlJar))
    const disabled = manager({ home: otherHome })
    disabled.config.updateSettings({ mavenLocalSearch: false })
    const unresolved = disabled.drivers.resolveDriver('mysql')
    await disabled.drivers.ensureLocalJars(unresolved)
    expect(unresolved.jars[0].downloaded).toBe(false)
  })

  it('rejects a local jar whose sha1 sidecar does not match', async () => {
    const home = join(tempDir(), 'home')
    const file = writeJar(mavenJarPath(home, mysqlJar))
    writeFileSync(`${file}.sha1`, `${'f'.repeat(40)}  mysql-connector-j-8.4.0.jar\n`)
    const { drivers } = manager({ home })

    expect(drivers.statuses().find((driver) => driver.id === 'mysql').jars[0].source).toBe('missing')
    expect(await drivers.importLocalJar(mysqlJar, true)).toBeUndefined()

    writeFileSync(`${file}.sha1`, `${sha1Of(file)}  mysql-connector-j-8.4.0.jar\n`)
    expect(await drivers.importLocalJar(mysqlJar, true)).toMatchObject({ downloaded: true })
  })
})

function routeDeps() {
  const repo = { path: '/home/u/.m2/repository', source: 'default', exists: true }
  const calls = { resolvePreset: [], resolveCustom: [], importLocalJars: [], searchLocalJars: [] }
  const mysqlJarStatus = {
    group: 'com.mysql',
    artifact: 'mysql-connector-j',
    version: '8.4.0',
    coordinates: 'com.mysql:mysql-connector-j:8.4.0',
    downloaded: false,
    file: '/data/mysql-connector-j.jar',
  }
  const customJarStatus = {
    group: 'com.acme',
    artifact: 'acme-jdbc',
    version: '1.0',
    coordinates: 'com.acme:acme-jdbc:1.0',
    downloaded: false,
    file: '/data/acme-jdbc.jar',
  }
  const statuses = [
    { id: 'mysql', name: 'MySQL', preset: 'mysql', needsJava: true, jars: [mysqlJarStatus], allJarsPresent: false },
    { id: 'redis', name: 'Redis', preset: 'redis', needsJava: false, jars: [], allJarsPresent: true },
    { id: 'custom-1', name: 'Custom', preset: null, needsJava: true, jars: [customJarStatus], allJarsPresent: false },
    { id: 'empty', name: 'Empty', preset: null, needsJava: true, jars: [], allJarsPresent: true },
  ]
  const deps = {
    ctx: {},
    paths: { dataDir: '/data', configFile: '/data/connections.json', bridgeJar: '/data/bridge.jar', version: '1.0.0' },
    config: {
      settings: () => ({ javaPath: '', mavenLocalSearch: true, mavenLocalRepo: '' }),
      snapshot: () => ({ connections: [] }),
      connection: () => undefined,
      dismissedNotices: () => [],
    },
    secrets: {},
    drivers: {
      localRepoStatus: () => repo,
      statuses: () => statuses,
      resolvePreset: (id) => {
        calls.resolvePreset.push(id)
        return { id, jars: statuses.find((entry) => entry.id === id)?.jars ?? [] }
      },
      resolveCustom: (id) => {
        calls.resolveCustom.push(id)
        return { id, jars: statuses.find((entry) => entry.id === id)?.jars ?? [] }
      },
      importLocalJars: async (jars, force) => {
        calls.importLocalJars.push({ jars, force })
        return jars.map((jar) => ({
          jar: { ...jar, downloaded: true, source: 'cache' },
          path: `/home/u/.m2/repository/${jar.artifact}.jar`,
          source: 'local-maven',
        }))
      },
      searchLocalJars: (jars, force) => {
        calls.searchLocalJars.push({ jars, force })
        return {
          repo,
          matches: jars.map((jar) => {
            const coordinates = `${jar.group}:${jar.artifact}:${jar.version}${jar.classifier === undefined ? '' : `:${jar.classifier}`}`
            return jar.artifact === 'mysql-connector-j'
              ? { coordinates, found: true, path: '/local/mysql-connector-j.jar', source: 'local-maven', sizeBytes: 4096 }
              : { coordinates, found: false }
          }),
        }
      },
    },
    java: { locate: () => ({ available: false, source: 'missing' }), bridgeReady: () => false },
    sql: { connectedIds: () => [] },
    redis: {},
    structure: {},
    log: () => undefined,
  }
  return { deps, calls, repo }
}

describe('local driver routes', () => {
  it('validates and answers /drivers/local-check', async () => {
    const { deps, calls, repo } = routeDeps()

    const result = await invokeRoute(deps, '/drivers/local-check', {
      jars: [{ group: 'com.mysql', artifact: 'mysql-connector-j', version: '8.4.0', classifier: 'jre8' }],
    })

    expect(result).toMatchObject({
      ok: true,
      data: {
        repo,
        matches: [
          {
            coordinates: 'com.mysql:mysql-connector-j:8.4.0:jre8',
            found: true,
            path: '/local/mysql-connector-j.jar',
            source: 'local-maven',
            sizeBytes: 4096,
          },
        ],
      },
    })
    expect(calls.searchLocalJars).toEqual([
      {
        jars: [{ group: 'com.mysql', artifact: 'mysql-connector-j', version: '8.4.0', classifier: 'jre8' }],
        force: true,
      },
    ])

    for (const body of [
      {},
      { jars: [] },
      { jars: Array.from({ length: 9 }, () => ({ group: 'a', artifact: 'b', version: '1' })) },
      { jars: [{ group: '../bad', artifact: 'b', version: '1' }] },
      { jars: [{ group: 'a', artifact: 'b', version: '1', classifier: 7 }] },
    ]) {
      const bad = await invokeRoute(deps, '/drivers/local-check', body)
      expect(bad.ok).toBe(false)
      expect(bad.error.code).toBe('invalid')
    }
  })

  it('imports all eligible drivers for /drivers/import-local', async () => {
    const { deps, calls, repo } = routeDeps()

    const result = await invokeRoute(deps, '/drivers/import-local', {})

    expect(result.ok).toBe(true)
    expect(result.data.repo).toEqual(repo)
    expect(result.data.drivers).toHaveLength(4)
    expect(calls.resolvePreset).toEqual(['mysql'])
    expect(calls.resolveCustom).toEqual(['custom-1'])
    expect(calls.importLocalJars.map((call) => call.force)).toEqual([true, true])
    expect(result.data.imported).toEqual([
      {
        driverId: 'mysql',
        coordinates: 'com.mysql:mysql-connector-j:8.4.0',
        path: '/home/u/.m2/repository/mysql-connector-j.jar',
        source: 'local-maven',
      },
      {
        driverId: 'custom-1',
        coordinates: 'com.acme:acme-jdbc:1.0',
        path: '/home/u/.m2/repository/acme-jdbc.jar',
        source: 'local-maven',
      },
    ])
  })

  it('supports one driver, skips Redis/empty drivers and rejects unknown ids', async () => {
    const { deps, calls } = routeDeps()

    const single = await invokeRoute(deps, '/drivers/import-local', { driverId: 'mysql' })
    expect(single.ok).toBe(true)
    expect(single.data.imported).toHaveLength(1)
    expect(single.data.imported[0].driverId).toBe('mysql')

    calls.resolvePreset.length = 0
    calls.importLocalJars.length = 0
    const redis = await invokeRoute(deps, '/drivers/import-local', { driverId: 'redis' })
    expect(redis).toMatchObject({ ok: true, data: { imported: [] } })
    expect(calls.resolvePreset).toEqual([])
    expect(calls.importLocalJars).toEqual([])

    const empty = await invokeRoute(deps, '/drivers/import-local', { driverId: 'empty' })
    expect(empty).toMatchObject({ ok: true, data: { imported: [] } })

    const missing = await invokeRoute(deps, '/drivers/import-local', { driverId: 'nope' })
    expect(missing.ok).toBe(false)
    expect(missing.error).toMatchObject({ code: 'not-found' })
  })
})
