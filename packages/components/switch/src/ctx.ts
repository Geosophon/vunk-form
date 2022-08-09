import { formItemProps, switchProps, switchEmits } from 'element-plus'

export const props = {
  ...formItemProps,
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