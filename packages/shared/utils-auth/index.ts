/**
 * 认证信息的本地存储读写。
 *
 * 原先由 `@vunk/skzz/shared/utils-auth` 提供，现由 @vunk-form 自持，
 * 只依赖 localStorage，不引入任何内部包。
 *
 * 业务方若已有自己的登录态存储，可在使用组件前调用 `setToken` / `setTenant`
 * 写入，或直接通过组件的 `url` / 请求头配置覆盖。
 */

const KeyConfig = {
  TokenKey: 'VUNK_FORM_REST_TOKEN',
  ApplicationKey: 'VUNK_FORM_REST_APPLICATION',
  TenantKey: 'VUNK_FORM_REST_TENANT',
} as const

function read (key: string) {
  if (typeof localStorage === 'undefined') return ''
  return localStorage.getItem(key) || ''
}

function write (key: string, value: string) {
  if (typeof localStorage === 'undefined') return value
  localStorage.setItem(key, value)
  return value
}

function remove (key: string) {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(key)
}

export { KeyConfig }

export function getToken () {
  return read(KeyConfig.TokenKey)
}

export function setToken (token: string) {
  return write(KeyConfig.TokenKey, token)
}

export function removeToken () {
  return remove(KeyConfig.TokenKey)
}

export function getApplication () {
  return read(KeyConfig.ApplicationKey)
}

export function setApplication (application: string) {
  return write(KeyConfig.ApplicationKey, application)
}

export function removeApplication () {
  return remove(KeyConfig.ApplicationKey)
}

export function getTenant () {
  return read(KeyConfig.TenantKey)
}

export function setTenant (tenant: string) {
  return write(KeyConfig.TenantKey, tenant)
}

export function removeTenant () {
  return remove(KeyConfig.TenantKey)
}
