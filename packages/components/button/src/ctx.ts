import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { buttonEmits, buttonProps } from 'element-plus'
import type { PropType } from 'vue'
import { ButtonSlots } from './types'

export const props = {
  ..._VkfFormItemCtx.props,
  ...buttonProps,
  buttonSlots: {
    type: Object as PropType<ButtonSlots>,
    default: () => ({}),
  },
  buttonLabel: {
    type: String,
    default: '',
  },
  validate: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  ...buttonEmits,
}
