import { PropType } from 'vue'
import { DefaultOptions } from './types'
import Vditor from 'vditor'

export const props = {
  modelValue: {
    type: Object as PropType<unknown>,
    default: () => ({}),
  },
  defaultOptions: {
    type: Object as PropType<DefaultOptions>,
    default: () => ({} as DefaultOptions),
  },

}

export const emits = {
  load: (e: Vditor) => e,
}