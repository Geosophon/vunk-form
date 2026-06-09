import { NormalObject, SetDataEvent } from '@vunk/core'
import type { PropType } from 'vue'

export const props = {
  data: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },
}

export const emits = {
  setData: (data: SetDataEvent) => data,
}
