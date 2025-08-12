import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElOption } from 'element-plus'
import { selectProps, selectEmits } from '@vunk-form/shared/element-plus'
import { PropType } from 'vue'
import { SelectSlots } from './types'
import type { VueComponentPropsType } from '@vunk/core'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'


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

  selectRef: null,

  optionsUrl: {
    type: String,
    default: '',
  },

  defaultModelValue: null,


  /**
   * multiple模式下，是否将选中的值转为字符串 
   */
  stringify: {
    type: Boolean,
    default: false,
  },

  slots: null,
  
}

export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...selectEmits,
}

export const createOnEmits = onEmitsFactory(emits)
