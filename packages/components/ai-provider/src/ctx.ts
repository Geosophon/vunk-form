import type { PropType } from 'vue'
import type { LanguageModel } from 'ai'
import type { AiFormClient } from './types'

export const props = {
  model: {
    type: Object as PropType<LanguageModel>,
    default: undefined,
  },
  /**
   * 自定义 AI 客户端，优先于 `model`
   */
  client: {
    type: Object as PropType<AiFormClient>,
    default: undefined,
  },
}
