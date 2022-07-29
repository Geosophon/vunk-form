import { formItemProps, switchProps, switchEmits } from 'element-plus'

export const props = {
  ...formItemProps,
  ...switchProps,
}

export const emits = {
  ...switchEmits,
}