import { SetDataEvent } from '@vunk/core/shared/types'
import type { PropType } from 'vue'
import { CreateIntoUndefined } from './types'
import { NOOP } from '@vunk/core/shared/utils-function'

const createIntoUndefined: CreateIntoUndefined = () => NOOP

export const props = {
  data: {
    type: Object as PropType<Record<string, any>>, 
    default: () => ({}),
  },
  createIntoUndefined: {
    type: Function as PropType<CreateIntoUndefined>,
    default: createIntoUndefined,
  },
}

export const emits = {
  setData: (e: SetDataEvent) => e,
}
