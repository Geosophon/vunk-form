import { SetDataEvent } from '@vunk/core/shared/types'
import { PropType } from 'vue'


export const props = {
  data: {
    type: Object as PropType<Record<string, any>>, 
    default: () => ({}),
  },
}

export const emits = {
  setData: (e: SetDataEvent) => e,
}
