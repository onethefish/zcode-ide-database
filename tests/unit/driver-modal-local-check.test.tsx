// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  saveCustomDriver: vi.fn(),
  checkLocalDrivers: vi.fn(),
}))

vi.mock('../../src/client/api', () => ({
  api: {
    saveCustomDriver: mocks.saveCustomDriver,
    checkLocalDrivers: mocks.checkLocalDrivers,
  },
}))

import { DriverModal } from '../../src/client/modals/DriverModal'

const repo = {
  path: 'C:\\Users\\me\\.m2\\repository',
  source: 'settings-xml' as const,
  exists: true,
}

function setup(): ReturnType<typeof render> {
  return render(
    <DriverModal
      open
      editing={null}
      onClose={() => undefined}
      onSaved={() => undefined}
      notify={() => undefined}
    />,
  )
}

describe('driver modal local repository check', () => {
  afterEach(() => {
    cleanup()
  })

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows found and missing coordinates returned by the host', async () => {
    mocks.checkLocalDrivers.mockResolvedValue({
      repo,
      matches: [
        {
          coordinates: 'com.example:one:1.0',
          found: true,
          path: 'C:\\repo\\com\\example\\one\\1.0\\one-1.0.jar',
          source: 'local-maven',
          sizeBytes: 2048,
        },
        { coordinates: 'com.example:two:2.0', found: false },
      ],
    })
    setup()
    fireEvent.change(screen.getByLabelText(/Maven 依赖/), {
      target: { value: 'com.example:one:1.0\ncom.example:two:2.0' },
    })
    fireEvent.click(screen.getByRole('button', { name: '检索本地仓库' }))
    await waitFor(() =>
      expect(mocks.checkLocalDrivers).toHaveBeenCalledWith([
        { group: 'com.example', artifact: 'one', version: '1.0' },
        { group: 'com.example', artifact: 'two', version: '2.0' },
      ]),
    )
    await waitFor(() => expect(screen.getByText(/已在本地仓库找到/)).toBeTruthy())
    expect(screen.getByText(/本地仓库未找到/)).toBeTruthy()
    expect(screen.getByText(/C:\\repo\\com\\example\\one\\1.0\\one-1.0.jar/)).toBeTruthy()
    expect(screen.getByText(/2\.0 KB/)).toBeTruthy()
  })

  it('clears stale results when the Maven coordinates change', async () => {
    let resolveCheck: (value: unknown) => void = () => undefined
    mocks.checkLocalDrivers.mockImplementation(
      () => new Promise((resolve) => { resolveCheck = resolve }),
    )
    setup()
    const input = screen.getByLabelText(/Maven 依赖/)
    fireEvent.change(input, { target: { value: 'com.example:one:1.0' } })
    fireEvent.click(screen.getByRole('button', { name: '检索本地仓库' }))
    await waitFor(() => expect(mocks.checkLocalDrivers).toHaveBeenCalledTimes(1))

    fireEvent.change(input, { target: { value: 'com.example:changed:2.0' } })
    resolveCheck({
      repo,
      matches: [{ coordinates: 'com.example:one:1.0', found: true, path: 'C:\\stale.jar', source: 'local-maven' }],
    })
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(screen.queryByText(/已在本地仓库找到/)).toBeNull()
    expect(screen.queryByText(/stale\.jar/)).toBeNull()
  })

  it('reports host errors without overwriting the save validation error area', async () => {
    mocks.checkLocalDrivers.mockRejectedValue(new Error('本地仓库不可读'))
    setup()
    fireEvent.change(screen.getByLabelText(/Maven 依赖/), { target: { value: 'g:a:1.0' } })
    fireEvent.click(screen.getByRole('button', { name: '检索本地仓库' }))
    await waitFor(() => expect(screen.getByText('本地仓库不可读')).toBeTruthy())
  })
})
