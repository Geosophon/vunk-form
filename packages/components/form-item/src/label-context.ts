import { inject, provide } from 'vue'

/**
 * 表单项 label 内置件的共享状态，由 VkfFormItem 的 core 提供，
 * 供 VkfFormItemAiButton 等组件在 label 插槽的任意位置消费。
 */
export interface FormItemLabelContext {
  readonly hasAi: boolean
  readonly generating: boolean
  handleGenerate: (e?: MouseEvent) => void | Promise<void>
  /** 中止进行中的生成，已写回字段的文本保留 */
  cancelGenerate: () => void
}

const KEY: symbol = Symbol('VkfFormItemLabelContext')

export function provideFormItemLabelContext (ctx: FormItemLabelContext) {
  provide(KEY, ctx)
}

export function useFormItemLabelContext (): FormItemLabelContext | null {
  return inject<FormItemLabelContext | null>(KEY, null)
}
