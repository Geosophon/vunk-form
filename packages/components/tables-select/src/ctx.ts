import type { PropType } from 'vue'
import { NormalObject } from '@vunk/shared'
import { _VkTablesV1CheckboxCtx, __VkTablesV1Checkbox } from '@vunk/plus/components/tables-v1-checkbox'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'



export const props = {

  ..._VkfFormItemCtx.props,

  ..._VkTablesV1CheckboxCtx.props,

  columns: {
    type: Array as PropType<any[]>,
    default: () => ([]),
  },
  prop: null,


  /**
   * @description v-model 绑定值
   */
  modelValue: {
    type: [Array, String] as PropType<NormalObject[] | string>,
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

  /**
   * @description 是否在补全 Rows 后更新 modelValue
   */
  updateWhenCompleted: {
    type: Boolean,
    default: false,
  },


  /**
   *  @description 是否将选中的数据 join 为字符串
   */
  stringify: {
    type: Boolean,
    default: false,
  },

  /**
   * @description 是否只读
   */
  readonly: {
    type: Boolean,
    default: undefined,
  },


  placeholder: {
    type: String,
    default: '',
  },


  /**
   * @description dialog 样式
   */
  dialogClass: null,

  /**
   * @description check 触发方式
   */
  checkTrigger: {
    type: String as PropType<'check' | 'rowClick'>,
    default: 'rowClick',
  },

}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  ..._VkTablesV1CheckboxCtx.emits,
  'update:modelValue': null,
}

export const createOnEmits = onEmitsFactory(emits)
