import type { PropType } from 'vue'

export const props = {
  labelWidth: {
    type: [String, Number],
    default: undefined,
  },
  labelPosition: {
    type: String as PropType<'left' | 'right' | 'top' | 'start' | 'end'>,
    // 默认值为 undefined，表示继承自 Form 的 labelPosition
    default: undefined,
  },

  labelSuffix: {
    type: String,
    default: undefined,
  },
}

export const emits = {
}
