
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { Func } from '@vunk/core'
import { NormalObject } from '@vunk/shared'
import { PropType } from 'vue'
import { TagProps } from 'element-plus'
export const props = {
  ..._VkfFormItemCtx.props,

  information: {
    type: Boolean,
    default: true,
  },

  modelValue: {
    type: Array<NormalObject>,
    default: () => [],
  },

  columns: {
    type: Array<any>,
    default: () => [],
  },

  labelRender: {
    type: Function as PropType<Func<any, string>>,
    default: undefined,
  },

  typeRender: {
    type: Function as PropType<Func<any, TagProps['type']>>,
    default: undefined,
  },
}

export const emits = {
}