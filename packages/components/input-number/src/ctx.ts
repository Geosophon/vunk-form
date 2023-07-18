import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { inputNumberProps, inputNumberEmits } from 'element-plus'
export const props = {
  ..._VkfFormItemCtx.props,
  ...inputNumberProps,
  readonly: {
    type: Boolean,
    default: undefined,
  },
  unit: {
    type: String,
    default: '',
  },
}
export const createBindProps = bindPropsFactory(props)

export const emits = {
  ...inputNumberEmits,
}
export const createOnEmits = onEmitsFactory(emits)
