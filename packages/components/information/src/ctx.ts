import { SetDataEvent } from '@vunk/core'
import { NormalObject } from '@vunk/shared'
import type { PropType } from 'vue'

export const props = {
  data: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },
  formItems: {
    type: Array as PropType<any[]>,
    default: () => ([]),
  },
}

export const emits = {
  setData: (e: SetDataEvent) => e,
}