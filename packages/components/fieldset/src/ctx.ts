import { PropType } from 'vue'

export const props = {
  labelWidth: {
    type: [String, Number],
    default: undefined,
  },
  labelPosition: {
    type: String as PropType<'left' | 'right' | 'top'>,
    default: undefined,
  },
}

export const emits = {
}
