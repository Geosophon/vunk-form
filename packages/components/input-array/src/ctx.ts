import { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'

export const props = {
  ..._VkfFormItemCtx.props,

  modelValue: {
    type: Array as PropType<any[]>,
    default: undefined,
  },

  /**
   * @description 是否可以 splice,  添加
   */
  splicable: {
    type: Boolean,
    default: true,
  },

  /**
   * @description 开启 form-item 的 label 上的操作区域, 在labelPosition为top时生效
   */
  labelActions: {
    type: Boolean,
    default: false,
  },

  defaultItemValue: null,

  source: {
    type: Object,
    default: () => ({}),
  },

  defaultModelValue: {
    type: Array as PropType<any[]>,
    default: undefined,
  },


  /**
   * @description 保留最后一行
   */
  keepLastRow: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  'update:modelValue': null,
}