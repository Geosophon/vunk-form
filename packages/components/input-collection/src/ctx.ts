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

  /**
   * @description 简述一行的内容, 用于 Infomation
   */
  summaryLabel: {
    type: Function as PropType<(data: NormalObject) => string>,
    default: (data) => {
      return Object.values(data).join(' ')
    },
  },


}

export const emits = {
  'update:modelValue': null,
}