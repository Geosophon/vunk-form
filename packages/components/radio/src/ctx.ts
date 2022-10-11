import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { RadioProps } from '@vunk-form/shared/types/form'
import { radioGroupProps, radioGroupEmits } from 'element-plus'
import { PropType } from 'vue'

export const props = {
  ..._VkfFormItemCtx.props,
  ...radioGroupProps,
  options: {
    type: Array as PropType<RadioProps[]>,
    default: () => [],
  },
  type: {
    type: String as PropType<'button'|'default'>,
    default: 'default',
  },

  modelValue: {
    type: [String, Number] as PropType<string | number>,
  },
  defaultModelValue: null,

}


export const emits = {
  ...radioGroupEmits,
}