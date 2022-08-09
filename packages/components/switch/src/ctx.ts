import { switchProps, switchEmits } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'

export const props = {
  ..._VkfFormItemCtx.props,
  ...switchProps,
  modelValue: {
    type: Boolean,
    default: undefined,
  },
  defaultModelValue: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  ...switchEmits,
}