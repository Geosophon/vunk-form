import { VkfDatePicker } from '@vunk-form/components/date-picker'
import type { Merge, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export type VkfDatePickerProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfDatePicker>,
  T
> 

export interface VkfDatePickerSource<P extends string = string> extends VkfDatePickerProps, BasicSource {
  prop: P,
  templateType: 'VkfDatePicker',
}


