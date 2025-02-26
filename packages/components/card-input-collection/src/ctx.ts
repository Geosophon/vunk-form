import { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { NormalObject } from '@vunk/shared'
import { Slots } from './types'

export const props = {
  ..._VkfFormItemCtx.props,

  formItems: {
    type: Array as PropType<any[]>,
    default: () => [],
  },

  modelValue: {
    type: Array as PropType<NormalObject[]>,
    default: () => [],
  },

  readonly: {
    type: Boolean,
    default: undefined,
  },

  /**
   * @description 是否可以splice
   */
  splicable: {
    type: Boolean,
    default: true,
  },

  slots: {
    type: Object as PropType<Slots>,
    default: () => ({}),
  },


}

export const emits = {

}
