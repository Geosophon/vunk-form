import { BasicSource } from '@vunk-form/shared'
import { VueComponentPropsType } from '@vunk/shared'
import type Core from './index.vue'

export interface SelectMedia {
  label: string,
  value: [string, string],
}




export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof Core>, BasicSource { 
  endProp?: P,
  startProp?: P,
  templateType: 'VkfDatePickerRange',
}



