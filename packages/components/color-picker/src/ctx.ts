// import { colorPickerEmits, colorPickerProps } from '@vunk-form/shared/element-plus'

import { colorPickerProps, colorPickerEmits } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'

export const props = {
  ..._VkfFormItemCtx.props,
  ...colorPickerProps,
}

export const emits = {
  ...colorPickerEmits,
}