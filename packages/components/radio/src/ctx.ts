import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { RadioProps } from '@vunk-form/shared/types/form'
import { onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { radioGroupProps, radioGroupEmits } from 'element-plus'
import type { PropType } from 'vue'

export const props = {
  ..._VkfFormItemCtx.props,
  ...radioGroupProps,
  options: {
    type: Array as PropType<RadioProps[]>,
    default: () => [],
  },

  /**
   * @description Radio 组件的风格类型 
   */
  type: {
    type: String as PropType<'button'|'radio'|'card'>,
    default: 'radio',
  },

  modelValue: {
    type: [String, Number] as PropType<string | number>,
  },

  slots: null,

}


export const emits = {
  ...radioGroupEmits,
}

export const createOnEmits = onEmitsFactory(emits)