import { switchProps, switchEmits } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { PropType } from 'vue'

export const props = {
  ..._VkfFormItemCtx.props,
  ...switchProps,
  modelValue: {
    type: [] as PropType<any>,
    default: undefined,
  },
  defaultModelValue: {
    default: false,
  },
}

export const emits = {
  ...switchEmits,
}