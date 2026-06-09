
import type { PropType } from 'vue'
import { TimePickerSlots } from './types'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { timePickerEmits, timePickerProps } from '@vunk-form/shared/element-plus'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  ...timePickerProps,
  ..._VkfFormItemCtx.props,

  timePickerSlots: {
    type: Object as PropType<TimePickerSlots>,
    default: undefined,
  },
  

}

export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...timePickerEmits,
}

export const createOnEmits = onEmitsFactory(emits)


