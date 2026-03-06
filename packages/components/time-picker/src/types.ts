import type { Func, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import VkfTimePicker from './index.vue'


export type TimePickerSlots = {
  default?: Func
  'range-separator'?: Func
}

export const timePickerEmits = {
  'update:modelValue': null,
  'change': null,
  'focus': null,
  'blur': null,
  'visible-change': null,
  'keydown': null,
}



export interface Source<P = string> 
extends VueComponentPropsType<typeof VkfTimePicker>, BasicSource { 
  prop?: P,
  templateType: 'VkfTimePicker',
}
