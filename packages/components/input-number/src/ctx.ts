import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { inputNumberProps, inputNumberEmits } from 'element-plus'
import type { PropType } from 'vue'
import { InputNumberSlots } from './types'
export const props = {
  ..._VkfFormItemCtx.props,
  ...inputNumberProps,
  formatter: null,
  parser: null,
  readonly: {
    type: Boolean,
    default: undefined,
  },
  unit: {
    type: String,
    default: '',
  },
  inputNumberSlots: {
    type: Object as PropType<InputNumberSlots>,
    default: undefined,
  },

  width: {
    type: [String, Number],
    default: '150px',
  },
}
export const createBindProps = bindPropsFactory(props)

export const emits = {
  ...inputNumberEmits,
}
export const createOnEmits = onEmitsFactory(emits)
