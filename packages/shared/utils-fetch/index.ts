/**
 * 请求相关的零依赖工具与全局配置。
 *
 * 原先 `baseURL` 来自 `@skzz/platform/shared/fetch/platform`，
 * 请求头约定来自 `@vunk/skzz/shared/utils-fetch`，现由 @vunk-form 自持。
 *
 * 业务方接入方式（任选其一）：
 * 1. 组件上直接传 `url`；
 * 2. 调用 `setBaseURL('/your-gateway')`；
 * 3. 在页面里预先挂 `window.__VUNK_FORM_CONFIG__ = { baseURL: '/your-gateway' }`。
 */
import { getApplication } from '@vunk-form/shared/utils-auth'

export interface VunkFormConfig {
  /** 文件服务等接口的根地址，默认同源（空字符串） */
  baseURL?: string
}

declare global {
  interface Window {
    __VUNK_FORM_CONFIG__?: VunkFormConfig
  }
}

let baseURL = ''

export function getConfig (): VunkFormConfig {
  const globalConfig = typeof window !== 'undefined'
    ? window.__VUNK_FORM_CONFIG__
    : undefined
  return {
    baseURL,
    ...globalConfig,
  }
}

export function setConfig (config: VunkFormConfig) {
  if (config.baseURL !== undefined) {
    baseURL = config.baseURL
  }
  return getConfig()
}

export function getBaseURL () {
  return getConfig().baseURL ?? ''
}

export function setBaseURL (url: string) {
  baseURL = url
  return baseURL
}

interface HeaderCarrier {
  headers?: HeadersInit
}

/**
 * 补齐通用请求头：`Application` 取自本地登录态，缺省 `platform`。
 * 仅处理 Headers 实例与普通对象两种形态，其余请求配置原样返回。
 */
export function setDefaultHeader<T extends HeaderCarrier> (config: T) {
  const { headers } = config
  const application = getApplication() || 'platform'

  if (headers instanceof Headers) {
    if (!headers.has('Application')) {
      headers.set('Application', application)
    }
  } else if (headers && !Array.isArray(headers)) {
    const record = headers as Record<string, string>
    if (!record.Application) {
      record.Application = application
    }
  }

  return config
}
