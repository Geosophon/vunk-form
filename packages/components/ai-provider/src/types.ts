import type { SetDataEvent } from '@vunk/core'
import type { NormalObject } from '@vunk/shared'

export interface AiFormClient {
  generate: (ctx: AiGenerateContext) => Promise<Record<string, any>>
  generateStream?: (
    ctx: AiGenerateContext,
    callbacks: AiStreamCallbacks,
  ) => Promise<void>
}

export interface AiStreamCallbacks {
  onChunk: (chunk: string) => void
  onDone?: (result?: Record<string, any>) => void
  onError?: (error: Error) => void
}

export interface AiGenerateContext {
  /**
   * 当前表单项的原始配置
   */
  formItem?: Record<string, any>

  /**
   * 当前字段的 AI 配置
   */
  ai: AiConfig

  /**
   * 整个表单当前数据
   */
  data?: NormalObject

  /**
   * 读取任意字段数据
   */
  getDataValue?: (k: any) => any

  /**
   * 写入表单数据
   */
  emitSetData?: (e: SetDataEvent) => void

  /**
   * 当前 AI 客户端
   */
  client: AiFormClient
}

export interface AiConfig {
  /**
   * 是否启用 AI 生成
   * @default true
   */
  enable?: boolean

  /**
   * 是否使用流式生成
   */
  stream?: boolean

  /**
   * 生成提示词
   */
  prompt?: string

  /**
   * 结构化输出约束
   */
  output?: any
}