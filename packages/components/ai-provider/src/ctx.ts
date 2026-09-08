import type { PropType } from 'vue'
import type { LanguageModel } from 'ai'

export const props = {
  model: {
    type: Object as PropType<LanguageModel>,
    required: true as const,
  },
}