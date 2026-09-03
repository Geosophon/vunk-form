import type { PropType } from 'vue'
import type { AiFormClient } from './types'

export const props = {
  client: {
    type: Object as PropType<AiFormClient>,
    required: true,
  },
}