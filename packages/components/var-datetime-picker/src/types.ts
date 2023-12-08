import { DatePickType } from 'element-plus'
import { VarDatePickerType } from './const'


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


export {}
