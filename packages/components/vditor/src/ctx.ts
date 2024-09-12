import { PropType } from 'vue'
import { DefaultOptions } from './types'
import Vditor from 'vditor'

export const props = {
  modelValue: {
    type: String,
    default: '',
  },
  defaultOptions: {
    type: Object as PropType<DefaultOptions>,
    default: () => ({} as DefaultOptions),
  },

  placeholder: {
    type: String,
    default: '问我任何问题...(Crtl + Enter 发送)',
  },

}

export const emits = {
  load: (e: Vditor) => e,
  'update:modelValue': (e: string) => e,
  ctrlEnter: (e: string) => e,
}
