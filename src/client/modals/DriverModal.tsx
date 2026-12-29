import { t, translateMessage, useLocale } from '../i18n'
import { useEffect, useMemo, useRef, useState, type ReactElement } from 'react'
import { SQL_DIALECT_LABEL } from '../../shared/presets'
import { sqlDialectOf } from '../../shared/dialect'
import type { DriverStatus, JarRef, LocalJarMatch, SqlDialect } from '../../shared/types'
import { api } from '../api'
import { copyText } from '../colmenu'
import { formatBytes } from '../format'
import { DatabaseIcon, IndexIcon } from '../icons'
import { Banner, Button, Field, Modal, Select, TextArea, TextInput } from '../ui'

export interface DriverModalProps {
  open: boolean
  editing: DriverStatus | null
  onClose: () => void
  onSaved: (drivers: DriverStatus[]) => void
  notify: (text: string, tone?: 'info' | 'success' | 'error') => void
}

function dialectOptions(): { value: SqlDialect; label: string }[] {
  return (Object.keys(SQL_DIALECT_LABEL) as SqlDialect[]).map((dialect) => ({
    value: dialect,
    label: SQL_DIALECT_LABEL[dialect],
  }))
}

function parseJars(text: string): JarRef[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('#'))
    .map((line) => {
      const parts = line.split(':').map((part) => part.trim())
      if (parts.length < 3) return null
      const version = parts[parts.length - 1] ?? ''
      const artifact = parts[parts.length - 2] ?? ''
      const group = parts.slice(0, -2).join(':')
      if (group === '' || artifact === '' || version === '') return null
      return { group, artifact, version }
    })
    .filter((jar): jar is JarRef => jar !== null)
}

function errorText(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error)
  return translateMessage(message)
}

export function DriverModal(props: DriverModalProps): ReactElement | null {
  const locale = useLocale()
  const dialectOptionsList = useMemo(() => dialectOptions(), [locale])
  const [name, setName] = useState('')
  const [dialect, setDialect] = useState<SqlDialect>('generic')
  const [driverClass, setDriverClass] = useState('')
  const [urlTemplate, setUrlTemplate] = useState('jdbc:custom://{{host}}:{{port}}/{{database}}')
  const [jarsText, setJarsText] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [localMatches, setLocalMatches] = useState<LocalJarMatch[] | null>(null)
  const [localCheckError, setLocalCheckError] = useState('')
  const [localChecking, setLocalChecking] = useState(false)
  // A save in flight must not close a different driver modal opened later.
  const requestRef = useRef(0)
  // A local check must not overwrite results after the input changed or the modal reopened.
  const localRequestRef = useRef(0)

  useEffect(() => {
    requestRef.current += 1
    localRequestRef.current += 1
    setError('')
    setSaving(false)
    setLocalMatches(null)
    setLocalCheckError('')
    setLocalChecking(false)
    if (!props.open) return
    const editing = props.editing
    if (editing) {
      setName(editing.name)
      setDialect(sqlDialectOf(editing.dialect))
      setDriverClass(editing.driverClass ?? '')
      setUrlTemplate(editing.urlTemplate ?? '')
      setJarsText(editing.jars.map((jar) => `${jar.group}:${jar.artifact}:${jar.version}`).join('\n'))
    } else {
      setName('')
      setDialect('generic')
      setDriverClass('')
      setUrlTemplate('jdbc:custom://{{host}}:{{port}}/{{database}}')
      setJarsText('')
    }
  }, [props.open, props.editing])

  if (!props.open) return null

  const clearLocalResults = (): void => {
    localRequestRef.current += 1
    setLocalMatches(null)
    setLocalCheckError('')
    setLocalChecking(false)
  }

  const checkLocal = async () => {
    const jars = parseJars(jarsText)
    if (jars.length === 0) {
      setError(t("请至少填写一行 Maven 坐标：group:artifact:version"))
      return
    }
    const request = ++localRequestRef.current
    setLocalChecking(true)
    setLocalCheckError('')
    setLocalMatches(null)
    try {
      const result = await api.checkLocalDrivers(jars)
      if (localRequestRef.current !== request) return
      setLocalMatches(result.matches)
    } catch (cause) {
      if (localRequestRef.current === request) {
        setLocalMatches(null)
        setLocalCheckError(errorText(cause))
      }
    } finally {
      if (localRequestRef.current === request) setLocalChecking(false)
    }
  }

  const save = async () => {
    if (name.trim() === '') {
      setError(t("请填写驱动名称"))
      return
    }
    if (driverClass.trim() === '') {
      setError(t("请填写 JDBC 驱动类名"))
      return
    }
    if (!/^jdbc:/.test(urlTemplate.trim())) {
      setError(t("JDBC URL 模板需以 jdbc: 开头"))
      return
    }
    if (!urlTemplate.includes('{{host}}')) {
      setError(t("JDBC URL 模板需包含 {{host}} 占位符"))
      return
    }
    const jars = parseJars(jarsText)
    if (jars.length === 0) {
      setError(t("请至少填写一行 Maven 坐标：group:artifact:version"))
      return
    }
    const request = requestRef.current
    setSaving(true)
    setError('')
    try {
      const response = await api.saveCustomDriver({
        id: props.editing?.id,
        name: name.trim(),
        dialect,
        driverClass: driverClass.trim(),
        urlTemplate: urlTemplate.trim(),
        jars,
      })
      if (requestRef.current !== request) return
      props.notify(props.editing ? t("自定义驱动已更新") : t("自定义驱动已创建"), 'success')
      props.onSaved(response.drivers)
      props.onClose()
    } catch (cause) {
      if (requestRef.current === request) setError(errorText(cause))
    } finally {
      if (requestRef.current === request) setSaving(false)
    }
  }

  return (
    <Modal
      open={props.open}
      title={
        <span className="dshdb-inline">
          <DatabaseIcon size={14} />
          {props.editing ? t("编辑驱动 · {p1}", { p1: props.editing.name }) : t("新增自定义驱动")}
        </span>
      }
      onClose={props.onClose}
      footer={
        <>
          <div className="dshdb-modal-foot-spacer" />
          <Button onClick={props.onClose}>{t("取消")}</Button>
          <Button variant="primary" loading={saving} onClick={() => void save()}>
            
            {t("保存")}
          </Button>
        </>
      }
    >
      <div className="dshdb-form">
        <div className="dshdb-form-grid">
          <Field label={t("名称")} required span>
            <TextInput value={name} autoFocus placeholder={t("例如 ClickHouse")} onChange={(event) => { setName(event.target.value); setError('') }} />
          </Field>
          <Field label={t("方言")} required>
            <Select
              options={dialectOptionsList}
              value={dialect}
              onValueChange={(value) => { setDialect(value as SqlDialect); setError('') }}
            />
          </Field>
          <Field label={t("驱动类")} required>
            <TextInput
              value={driverClass}
              placeholder="com.example.jdbc.Driver"
              onChange={(event) => { setDriverClass(event.target.value); setError('') }}
            />
          </Field>
          <Field
            label={t("JDBC URL 模板")}
            required
            span
            hint={t("占位符：{{host}} {{port}} {{database}}，例如 jdbc:mysql://{{host}}:{{port}}/{{database}}")}
          >
            <TextInput value={urlTemplate} onChange={(event) => { setUrlTemplate(event.target.value); setError('') }} />
          </Field>
          <Field
            label={t("Maven 依赖")}
            required
            span
            hint={t("每行一个 group:artifact:version；加载顺序即书写顺序")}
          >
            <TextArea
              value={jarsText}
              onChange={(event) => {
                setJarsText(event.target.value)
                setError('')
                clearLocalResults()
              }}
              placeholder={'com.example:example-jdbc:1.0.0'}
              style={{ minHeight: 84 }}
            />
            <div className="dshdb-inline" style={{ marginTop: 6 }}>
              <Button
                size="sm"
                variant="ghost"
                icon={<IndexIcon size={12} />}
                loading={localChecking}
                disabled={localChecking}
                onClick={(event) => {
                  event.preventDefault()
                  void checkLocal()
                }}
              >
                {t("检索本地仓库")}
              </Button>
            </div>
            {localCheckError ? <span className="dshdb-field-error">{localCheckError}</span> : null}
            {localMatches !== null ? (
              <div className="dshdb-list" style={{ marginTop: 4 }}>
                {localMatches.map((match) => (
                  <div
                    className="dshdb-file-row"
                    key={match.coordinates}
                    title={match.path ?? match.coordinates}
                  >
                    <span className="dshdb-dot" data-tone={match.found ? 'success' : 'warn'} />
                    <span className="dshdb-mono">{match.coordinates}</span>
                    <span className="dshdb-muted">
                      {match.found
                        ? [
                            t("已在本地仓库找到"),
                            match.path,
                            match.source === 'local-gradle'
                              ? t("本地 Gradle 缓存")
                              : match.source === 'local-maven'
                                ? t("本地 Maven 仓库")
                                : undefined,
                            match.sizeBytes === undefined ? undefined : formatBytes(match.sizeBytes),
                          ]
                            .filter((part): part is string => part !== undefined && part !== '')
                            .join(' · ')
                        : t("本地仓库未找到")}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
          </Field>
        </div>
        {error ? (
          <Banner
            tone="error"
            actions={
              <Button size="sm" variant="ghost" title={t("复制错误信息")} onClick={() => void copyText(error)}>
                
                {t("复制")}
              </Button>
            }
          >
            {error}
          </Banner>
        ) : null}
      </div>
    </Modal>
  )
}