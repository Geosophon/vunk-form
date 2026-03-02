import type { AnyFunc, NormalObject } from '@vunk/shared'
import type { PropType } from 'vue'
import type { Modules } from './types'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'

export const props = {
  ..._VkfFormItemCtx.props,
  columns: {
    type: Array as PropType<any[]>,
    default: () => [],
  },

  /**
   * @description 表格数据 v-model
   */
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
   * @description 开启 form-item 的 label 上的操作区域, 在labelPosition为top时生效
   */
  labelActions: {
    type: Boolean,
    default: false,
  },

  /**
   * @description 添加记录时的默认值
   */
  defaultItemValue: {
    type: [Object, Function] as PropType<NormalObject| (() => NormalObject)>,
    default: () => ({}),
  },

  dialogFormProps: {
    type: Object,
    default: () => ({}),
  },

  validateCatch: {
    type: Function as PropType<AnyFunc>,
  },

  modules: {
    type: Array as PropType<Modules[]>,
    default: () => ['operations:add'],
  },

  /**
   * @description 正在编辑的 dialog 表单数据
   */
  formdata: {
    type: Object as PropType<NormalObject>,
    default: undefined,
  },
}

export const emits = {
  'update:modelValue': null,
  'update:formdata': null,
}
