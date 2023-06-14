import type { Func, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'
import VkfDatePicker from './index.vue'


export type DatePickerSlots = {
  default?: Func
  'range-separator'?: Func
}

export const datePickerEmits = {
  'update:modelValue': null,
  'change': null,
  'focus': null,
  'blur': null,
  'calendar-change': null,
  'panel-change': null,
  'visible-change': null,
}



export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfDatePicker>, BasicSource { 
  prop?: P,
  templateType: 'VkfButton',
}
