import { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { NormalObject } from '@vunk/shared'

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


  /**
   * @description card中的模板是否继承父级表单的模板
   */
  inheritTemplates: {
    type: Boolean,
    default: false,
  },
}

export const emits = {

}
