import { SetDataEvent } from '@vunk/core/shared/types'
import { PropType } from 'vue'
import { CreateIntoUndefined } from './types'

const defaultIntoUndefined = (currentData, currentK, nextK) => {
  if (nextK === undefined) return
  if (typeof nextK === 'number') {
    currentData[currentK] = []
  } else {
    currentData[currentK] = {}
  }
}
const createIntoUndefined: CreateIntoUndefined = () => defaultIntoUndefined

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
