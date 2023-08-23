import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElOption } from 'element-plus'
import { selectProps, selectEmits } from '@vunk-form/shared/element-plus'
import { PropType } from 'vue'
import { SelectSlots } from './types'
import type { VueComponentPropsType } from '@vunk/core'

export const props = {
  ..._VkfFormItemCtx.props,
  ...selectProps,
  options: {
    type: Array as PropType<VueComponentPropsType<typeof ElOption>[]> ,
    default: () => [],
  },

  selectSlots: {
    type: Object as PropType<SelectSlots>,
    default: undefined,
  },

  optionsUrl: {
    type: String,
    default: '',
  },

  defaultModelValue: null,
  
}


export const emits = {
  ...selectEmits,
}
