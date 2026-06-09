
import { inputProps, inputEmits } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import type { PropType } from 'vue'
import { InputSlots } from './types'
import type {} from 'element-plus/es/utils'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  ...inputProps,
  formatter: null,
  parser: null,
  ..._VkfFormItemCtx.props,
  maxlength: {
    type: Number,
    required: false,
  },
  minlength: {
    type: Number,
    required: false,
  },
  inputSlots: {
    type: Object as PropType<InputSlots>,
    default: undefined,
  },
  rows: {
    type: Number,
    default: undefined,
  },
}
export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...inputEmits,
}
export const createOnEmits = onEmitsFactory(emits)

