import type { ComputedRef, Ref } from 'vue'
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
  /**
   * 思考模型的推理增量，模型不产生推理时不会触发
   */
  onReasoning?: (chunk: string) => void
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

  /**
   * 本次生成的中止信号，取消生成时触发。
   * 自定义 `client` 应把它接到请求上（AI SDK 为 `abortSignal`），
   * 否则取消只停止后续写回，请求仍在服务端继续生成
   */
  signal?: AbortSignal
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

/**
 * 生成过程的时机回调
 */
export interface AiGenerateHooks {
  /**
   * 流式生成的首个分块到达，参数为已累积正文。
   * 推理增量也算分块，因此思考模型往往在正文之前就会触发一次。
   * 常用于关闭弹窗，让生成过程可见。
   */
  onFirstChunk?: (text: string) => void
}

/**
 * 传递给 `VkfAiProvider` 的 `dialog` 插槽的上下文
 */
export interface AiDialogContext extends AiGenerateContext {
  /**
   * 触发按钮的元素，可用于锚定 popover
   */
  el?: HTMLElement

  /**
   * 以当前上下文执行生成流程，可覆盖部分 AI 配置
   */
  generate: (ai?: Partial<AiConfig>, hooks?: AiGenerateHooks) => Promise<void>
}

/**
 * 生成入口与 `dialog` 插槽之间的桥接层
 */
export interface AiHost {
  /**
   * 是否提供了 `dialog` 插槽
   */
  hasDialog: boolean

  /**
   * 当前打开的生成上下文
   */
  active: Ref<AiDialogContext | null>

  visible: ComputedRef<boolean>

  openDialog: (ctx: AiDialogContext) => void

  closeDialog: () => void
}