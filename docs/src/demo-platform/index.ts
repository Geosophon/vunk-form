/**
 * 文档示例使用的「文件 / 登录接口」最小实现。
 *
 * 原先示例直接 `import` 公司内部包 `@skzz/platform`，开源后改为这份自持实现：
 * 只要把 `baseURL` 指向你自己的服务端（`setBaseURL` 或组件 `url` prop），
 * 示例就能跑通。接口契约写在每个函数上方。
 */
import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { getBaseURL } from '@vunk-form/shared/utils-fetch'
import { getTenant, getToken, setToken } from '@vunk-form/shared/utils-auth'

export { rFile } from '@vunk-form/shared/api-file'
export type { FileRecord } from '@vunk-form/shared/api-file'

export interface R<T = any> {
  code: number
  message?: string
  data?: T
  datas?: T
}

export const restFetch = new RestFetch({
  baseURL: getBaseURL(),
})

function authHeaders (): Headers {
  const headers = new Headers()
  const token = getToken()
  if (token) headers.set('Token', token)
  const tenant = getTenant()
  if (tenant) headers.set('Tenant', tenant)
  return headers
}

/**
 * 统一请求：`{baseURL}{path}` → `R<T>`
 */
export async function request<T> (path: string, init: RequestInit = {}): Promise<T> {
  const headers = authHeaders()
  if (init.body && !(init.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(`${getBaseURL()}${path}`, { ...init, headers })
  if (!response.ok) {
    throw new Error(`${path} failed: ${response.status} ${response.statusText}`)
  }

  const body = await response.json() as R<T>
  if (body.code !== 200) {
    throw body
  }
  return (body.datas ?? body.data) as T
}

export interface LoginParams {
  userCode: string
  password: string
  captcha?: string
  captchaId?: string
  padValue?: string
}

/**
 * 登录：`POST /login` → `{ token }`，成功后写入本地登录态
 */
export function loginByPassword (params: LoginParams) {
  return request<{ token: string }>('/login', {
    method: 'POST',
    body: JSON.stringify(params),
  }).then((res) => {
    if (res?.token) setToken(res.token)
    return res
  })
}

/**
 * 验证码：`GET /login/captcha` → `{ captcha, captchaId }`
 */
export function rCaptcha () {
  return request<{ captcha: string, captchaId: string }>('/login/captcha')
}

/**
 * 上传：`POST /file/upload`（multipart/form-data）→ `FileRecord`
 */
export function upload (
  data: { dirId?: string, uploads: File | Blob },
  init?: { signal?: AbortSignal },
) {
  const form = new FormData()
  form.append('file', data.uploads)
  if (data.dirId) form.append('dirId', data.dirId)

  return request<import('@vunk-form/shared/api-file').FileRecord>('/file/upload', {
    method: 'POST',
    body: form,
    signal: init?.signal,
  })
}
