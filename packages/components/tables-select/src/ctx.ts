import { PropType } from 'vue'
// import { _VkfSelectCtx } from '@vunk-form/components/select'
import { NormalObject } from '@vunk/shared'
import { _VkTablesV1CheckboxCtx } from '@vunk/plus/components/tables-v1-checkbox'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'

// _VkfSelectCtx.props.clearable


export const props = {

  ..._VkfFormItemCtx.props,

  ..._VkTablesV1CheckboxCtx.props,

  /**
   * @description v-model 绑定值
   */
  modelValue: {
    type: Array as PropType<NormalObject[]>,
    default: () => [],
  },

  labelField: {
    type: String,
    default: 'label',
  },

  clearable: {
    type: Boolean,
    default: true,
  },

  multiple: {
    type: Boolean,
    default: true,
  },

  
  /**
   * @description 获取完整数据
   */
  getRows: {
    type: Function as PropType<
      (ids: any[]) => Promise<NormalObject[]>
    >,
    default: () => ([]),
  },


}

export const emits = {
  ..._VkTablesV1CheckboxCtx.emits,
}