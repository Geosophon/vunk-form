
import type { PropType } from 'vue'
import { DatePickerSlots } from './types'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { datePickerEmits, datePickerProps } from '@vunk-form/shared/element-plus'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  ...datePickerProps,
  ..._VkfFormItemCtx.props,

  datePickerSlots: {
    type: Object as PropType<DatePickerSlots>,
    default: undefined,
  },
  

}

export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...datePickerEmits,
}

export const createOnEmits = onEmitsFactory(emits)


