import { DatePickType } from 'element-plus'
import { VarDatePickerType } from './const'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk/form'
import type CoreVue from './index.vue'


export interface VarDatePickerTypeMedia {
  label: string
  value: VarDatePickerType
  format: string
}

export interface ElDatePickerTypeMedia {
  label: string
  value: DatePickType
  varDatePickerType: VarDatePickerType
  isRange?: boolean
  hasTime?: boolean
}



export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof CoreVue>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfVarDatetimePicker',
}



export {}
