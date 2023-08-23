import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { sliderProps, sliderEmits } from 'element-plus'
export const props = {
  ..._VkfFormItemCtx.props,
  ...sliderProps,
  modelValue: null,
  defaultModelValue: null,
}

export const emits = {
  ...sliderEmits,
}