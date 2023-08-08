import { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { sliderProps, sliderEmits } from 'element-plus'
export const props = {
  ..._VkfFormItemCtx.props,
  ...sliderProps,
  modelValue: {
    type: [] as PropType<any>,
    default: undefined,
  },
  defaultModelValue: null,
}

export const emits = {
  ...sliderEmits,
}