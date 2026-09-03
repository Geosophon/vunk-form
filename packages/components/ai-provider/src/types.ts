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
   * 当前要生成的字段 prop
   */
  prop: any

  /**
   * 当前字段的 label
   */
  label?: string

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

export type AiFieldCustomizer = (
  ctx: AiGenerateContext,
) => void | Promise<void>