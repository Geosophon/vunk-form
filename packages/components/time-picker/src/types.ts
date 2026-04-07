import type { Func, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import VkfTimePicker from './index.vue'


export type TimePickerSlots = {
  default?: Func
  'range-separator'?: Func
}

export interface Source<P = string> 
extends VueComponentPropsType<typeof VkfTimePicker>, BasicSource { 
  prop?: P,
  templateType: 'VkfTimePicker',
}
