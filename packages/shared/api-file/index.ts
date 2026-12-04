/**
 * 文件元信息接口，由 @vunk-form 自持。
 *
 * 原先来自 `@skzz/platform/api/basic` 的 `rFile`。默认契约：
 *
 * ```
 * GET {baseURL}/file?fileId={fileId}
 * Header: Token / Tenant / Application
 * Response: { code: 200, datas: FileRecord }
 * ```
 *
 * 服务端契约不同就直接改这个文件，或在使用方把 `baseURL` 指向自己的网关。
 */
import { getToken, getTenant } from '@vunk-form/shared/utils-auth'
import { getBaseURL } from '@vunk-form/shared/utils-fetch'

export interface R<T> {
  code: number
  message?: string
  data?: T
  datas?: T
}

export interface FileRecord {
  id: string
  realName: string
  size: number
  [key: string]: any
}

export async function rFile (params: { fileId: string }): Promise<FileRecord> {
  const url = new URL(`${getBaseURL()}/file`, typeof location !== 'undefined' ? location.origin : undefined)
  url.searchParams.set('fileId', params.fileId)

  const headers = new Headers()
  const token = getToken()
  if (token) headers.set('Token', token)
  const tenant = getTenant()
  if (tenant) headers.set('Tenant', tenant)

  const response = await fetch(url, { headers })
  if (!response.ok) {
    throw new Error(`rFile failed: ${response.status} ${response.statusText}`)
  }

  const body = await response.json() as R<FileRecord>
  if (body.code !== 200) {
    throw body
  }

  return (body.datas ?? body.data) as FileRecord
}
