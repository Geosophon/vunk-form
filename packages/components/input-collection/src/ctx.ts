import { PropType } from 'vue'
import { Column } from './types'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { NormalObject } from '@vunk/shared'

export const props = {
  ..._VkfFormItemCtx.props,
  columns: {
    type: Array as PropType<Column<any>[]>,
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

}

export const emits = {
  'update:modelValue': null,
}