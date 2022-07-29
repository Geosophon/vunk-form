import { VkfDatePicker } from '@vunk-form/components/date-picker'
import type { Merge, VueComponentPropsType } from '@vunk/core'

export type VkfDatePickerProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfDatePicker>,
  T
> 

export type VkfDatePickerSource<P = string> = VkfDatePickerProps<{ 
  prop: P,
  templateType: 'VkfDatePicker',
}>

