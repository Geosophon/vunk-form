
import { PropType } from 'vue'
import { DatePickerSlots } from './types'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { datePickerEmits, datePickerProps } from '@vunk-form/shared/element-plus'

export const props = {
  ...datePickerProps,
  ..._VkfFormItemCtx.props,

  datePickerSlots: {
    type: Object as PropType<DatePickerSlots>,
    default: undefined,
  },
  

}


export const emits = {
  ...datePickerEmits,
}

