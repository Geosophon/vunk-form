// import { colorPickerEmits, colorPickerProps } from '@vunk-form/shared/element-plus'

import { colorPickerProps, colorPickerEmits } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'

export const props = {
  ..._VkfFormItemCtx.props,
  ...colorPickerProps,
  colorFormat: null,

  colorPickerRef: {
    type: Function as PropType<AnyFunc>,
    default: undefined,
  },
}

export const emits = {
  ...colorPickerEmits,
}